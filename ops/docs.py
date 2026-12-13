#!/usr/bin/python3
"""Generate a Pages inventory in CI or pull static files as the isolated ngdocs user."""
import concurrent.futures
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import sys
import tempfile
from urllib.request import urlopen

ROOT = Path('/var/lib/ngdocs')
BASE = 'https://doerrdev.github.io/NG-Doc/'
INDEX = 'mirror-files.json'


def digest(data):
    return hashlib.sha256(data).hexdigest()


def inventory():
    root = Path('.vitepress/dist')
    files = {p.relative_to(root).as_posix(): digest(p.read_bytes())
             for p in sorted(root.rglob('*')) if p.is_file() and p.name != INDEX}
    (root / INDEX).write_text(json.dumps(files))


def get(name, limit):
    with urlopen(BASE + name, timeout=25) as res:
        data = res.read(limit + 1)
    if len(data) > limit:
        raise ValueError(name)
    return data


def pull():
    data = get(INDEX, 1024**2)
    files = json.loads(data)
    current = ROOT / 'current'
    target = ROOT / digest(data)
    if current.resolve() == target and target.is_dir():
        return
    if 'index.html' not in files or len(files) > 2000 or shutil.disk_usage(ROOT).free < 1024**3:
        raise ValueError('Invalid inventory or low disk space')
    previous = current.resolve()
    with tempfile.TemporaryDirectory(dir=ROOT) as tmp:
        stage = Path(tmp)
        def copy(name):
            if not re.fullmatch(r'(?:[A-Za-z0-9_-]+/)*[@A-Za-z0-9_-][@A-Za-z0-9._-]*\.(?:html|js|css|json|xml|jpg|png|mp4|woff2?)', name):
                raise ValueError(name)
            out = stage / name
            out.parent.mkdir(parents=True, exist_ok=True)
            old = current / name
            if old.is_file() and digest(old.read_bytes()) == files[name]:
                os.link(old, out)
                return 0
            blob = get(name, 32 * 1024**2)
            if digest(blob) != files[name]:
                raise ValueError('Digest mismatch: ' + name)
            out.write_bytes(blob)
            return len(blob)
        with concurrent.futures.ThreadPoolExecutor(5) as pool:
            total = 0
            for size in pool.map(copy, files):
                total += size
                if total > 300 * 1024**2:
                    raise ValueError('Oversized site')
        stage.chmod(0o755)
        if not target.exists():
            stage.rename(target)
    link = ROOT / 'next'
    link.unlink(missing_ok=True)
    link.symlink_to(target)
    link.replace(current)
    for old in ROOT.iterdir():
        if old not in (target, previous) and re.fullmatch('[a-f0-9]{64}', old.name):
            shutil.rmtree(old)
    print('Published', len(files), 'files')


if __name__ == '__main__':
    inventory() if sys.argv[1:] == ['inventory'] else pull()
