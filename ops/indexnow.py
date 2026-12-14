"""Validate built alternate links and submit changed Pages URLs after deployment."""
import argparse
import json
import subprocess
import time
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen

BASE = "https://doerrdev.github.io/NG-Doc/"
KEY = "e0ead0d2d7ca4d11a3d8d53676d22c84"
LOCATION = BASE + KEY + ".txt"
LANGS = {"zh-CN": "", "en-US": "en/", "zh-TW": "zh-TW/", "x-default": ""}
DIST = Path(".vitepress/dist")


class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "link" and "hreflang" in a and a.get("rel") == "alternate":
            self.links.append((a["hreflang"], a["href"]))
        if tag == "link" and a.get("rel") == "canonical":
            self.links.append(("canonical", a["href"]))


def validate():
    urls = {node.text for node in ET.parse(DIST / "sitemap.xml").findall("{*}url/{*}loc")}
    if not urls or (DIST / (KEY + ".txt")).read_text().strip() != KEY:
        raise ValueError("Missing sitemap entries or IndexNow key")
    for url in sorted(urls):
        if not url.startswith(BASE):
            raise ValueError(url)
        path = url[len(BASE):]
        local = path + "index.html" if url.endswith("/") else path
        page = Head()
        page.feed((DIST / local).read_text(encoding="utf-8").split("</head>", 1)[0])
        slug = path.split("/", 1)[1] if path.startswith(("en/", "zh-TW/")) else path
        expected = [(lang, BASE + prefix + slug) for lang, prefix in LANGS.items()]
        expected.append(("canonical", url))
        if sorted(page.links) != sorted(expected) or any(href not in urls for _, href in expected):
            raise ValueError(f"Invalid alternate links: {url}: {page.links}")
    print(f"Validated {len(urls)} pages")
    return urls


def changed(urls, before):
    if not before or not before.strip("0"):
        return sorted(urls)
    paths = subprocess.check_output(
        ["git", "diff", "--name-only", "--no-renames", "-z", before, "HEAD"],
    ).decode().split("\0")
    if any(p.startswith((".vitepress/", "public/")) for p in paths):
        return sorted(urls)
    result = set()
    for p in paths:
        if p.endswith(".md"):
            path = Path(p)
            route = p[:-8] if path.name == "index.md" else p[:-3] + ".html"
            if BASE + route in urls or (not path.exists() and route.startswith(("topics/", "guide/", "en/", "zh-TW/"))):
                result.add(BASE + route)
    return sorted(result)


def submit(urls):
    for attempt in range(6):
        try:
            with urlopen(LOCATION, timeout=10) as response:
                if response.read().decode().strip() == KEY:
                    break
        except OSError:
            pass
        if attempt == 5:
            raise RuntimeError("Published IndexNow key is not available")
        time.sleep(10)
    for start in range(0, len(urls), 10000):
        batch = urls[start:start + 10000]
        body = dict(host="doerrdev.github.io", key=KEY, keyLocation=LOCATION, urlList=batch)
        req = Request("https://api.indexnow.org/indexnow", json.dumps(body).encode(),
                      {"Content-Type": "application/json; charset=utf-8"})
        with urlopen(req, timeout=25) as response:
            if response.status not in (200, 202):
                raise RuntimeError(f"Unexpected IndexNow response {response.status}")
            print(f"IndexNow HTTP {response.status}: {len(batch)} URLs")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--before")
    parser.add_argument("--send", action="store_true")
    args = parser.parse_args()
    if args.send:
        targets = json.loads(Path("indexnow-urls.json").read_text())
        if any(not url.startswith(BASE) for url in targets):
            raise ValueError("Unexpected host or base path")
        if targets:
            submit(targets)
        else:
            print("No document changes")
    else:
        pages = validate()
        if args.before is not None:
            targets = changed(pages, args.before)
            Path("indexnow-urls.json").write_text(json.dumps(targets))
            print(f"Queued {len(targets)} URLs")
