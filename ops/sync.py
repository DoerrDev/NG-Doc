#!/usr/bin/python3
"""Fetch only official stable NextGestures assets. Publish the manifest last."""
import base64
import hashlib
import json
import re
import shutil
import tempfile
import urllib.request
from pathlib import Path
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey

ROOT = Path('/var/lib/ngmirror')
PUBLIC = 'https://ng.sayhey.top/download/'
REPO = 'DoerrDev/NextGestures'
KEY = base64.b64decode('RWQLWJ2jQE596kpADg0wpyzTw8FQ4cM0i+b+J0P1n7KGRRwC1i0dtO1B')
VERSION = r'[0-9]{1,6}\.[0-9]{1,6}\.[0-9]{1,6}'


def require(condition, error):
    if not condition:
        raise ValueError(error)


def fetch(url, limit):
    request = urllib.request.Request(url, headers={'User-Agent': 'NextGestures-mirror'})
    with urllib.request.urlopen(request, timeout=30) as response:
        data = response.read(limit + 1)
        require(len(data) <= limit, 'size limit')
        return data


def verify(data, signature):
    lines = base64.b64decode(signature).splitlines()
    packet = base64.b64decode(lines[1])
    require(packet[:2] == b'ED' and packet[2:10] == KEY[2:10], 'unexpected signing key')
    key = Ed25519PublicKey.from_public_bytes(KEY[10:])
    key.verify(packet[10:], hashlib.blake2b(data).digest())
    require(lines[2].startswith(b'trusted comment: '), 'missing trusted comment')
    key.verify(base64.b64decode(lines[3]), packet[10:] + lines[2][17:])


def sync():
    release = json.loads(fetch(f'https://api.github.com/repos/{REPO}/releases/latest', 2**20))
    tag = release['tag_name']
    require(re.fullmatch('v' + VERSION, tag), 'unexpected tag')
    version = tag[1:]
    latest = ROOT / 'latest.json'
    if latest.exists():
        old = json.loads(latest.read_text())['version'].lstrip('v')
        if old == version and (ROOT / version).is_dir():
            return
        require(tuple(map(int, version.split('.'))) >= tuple(map(int, old.split('.'))), 'rollback')
    require(shutil.disk_usage(ROOT).free > 1024**3, 'low disk space')
    assets = {a['name']: a for a in release['assets']}

    def asset(name, limit=128 * 1024**2):
        info = assets[name]
        require(0 < info['size'] <= limit, name)
        data = fetch(f'https://github.com/{REPO}/releases/download/{tag}/{name}', info['size'])
        require('sha256:' + hashlib.sha256(data).hexdigest() == info['digest'], name)
        return data

    manifest = json.loads(asset('latest.json', 512 * 1024))
    require(manifest['version'].lstrip('v') == version, 'version mismatch')
    exe = f'NextGestures_{version}_x64-setup.exe'
    dmg = f'NextGestures_{version}_universal.dmg'
    mac = 'NextGestures.app.tar.gz'
    platforms = manifest['platforms']
    expected = {'windows-x86_64': exe, 'darwin-aarch64': mac, 'darwin-x86_64': mac}
    require(platforms.keys() == expected.keys(), 'unexpected targets')
    with tempfile.TemporaryDirectory(dir=ROOT) as tmp:
        stage = Path(tmp)
        for name in [exe, mac, dmg]:
            data = asset(name)
            for target, filename in expected.items():
                if name == filename:
                    verify(data, platforms[target]['signature'])
                    platforms[target]['url'] = PUBLIC + version + '/' + name
            (stage / name).write_bytes(data)
            del data
        stage.chmod(0o755)
        if not (ROOT / version).exists():
            stage.rename(ROOT / version)
        else:
            for name in [exe, mac, dmg]:
                require((ROOT / version / name).read_bytes() == (stage / name).read_bytes(), name)
    pending = ROOT / 'pending'
    pending.write_text(json.dumps(manifest, ensure_ascii=False))
    pending.replace(latest)
    older = [p for p in ROOT.iterdir() if re.fullmatch(VERSION, p.name) and p.name != version]
    for path in sorted(older, key=lambda p: p.stat().st_mtime, reverse=True)[1:]:
        shutil.rmtree(path)
    print('Published', tag)


if __name__ == '__main__':
    sync()
