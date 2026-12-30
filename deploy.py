#!/usr/bin/env python3
"""Publish immutable assets, switch entry pages last, and restore them on failure."""
import argparse
import hashlib
import json
import mimetypes
import os
from pathlib import Path
import re
import subprocess

from alibaba import Alibaba
from build import sha256, ROBOTS, SITE
from xml.etree import ElementTree as ET
from verify_site import Client, require, verify

ENTRIES = ("preview.html", "release.json", "index.html")
REFRESH_PATHS = ["/", "/index.html", "/preview.html", "/release.json"]


def content_type(key):
    return {".js": "application/javascript", ".woff2": "font/woff2"}.get(Path(key).suffix) or mimetypes.guess_type(key)[0] or "application/octet-stream"


def validate_build(folder):
    manifest = json.loads((folder / "release.json").read_text())
    require(bool(re.fullmatch(r"[0-9a-f]{40}", manifest.get("revision", ""))), "Invalid release revision")
    prefix = f"/releases/{manifest['revision']}/"
    for path, digest in manifest["files"].items():
        require(path.startswith("/") and ".." not in Path(path).parts, "Unsafe manifest path")
        if path.endswith(".html"):
            require(bool(re.fullmatch(r"/[a-z0-9-]+[.]html", path)), "HTML needs a stable URL")
        else:
            require(path in ("/sitemap.xml", "/robots.txt") or path.startswith(prefix), "Invalid asset path")
        require(sha256((folder / path.lstrip("/")).read_bytes()) == digest, f"Build file differs from manifest: {path}")
    require("/index.html" in manifest["files"] and "/preview.html" in manifest["files"], "Build entry pages are missing")
    pages = {SITE + ("/" if path == "/index.html" else path) for path in manifest["files"]
             if path.endswith(".html") and path != "/preview.html"}
    require({"/sitemap.xml", "/robots.txt"} <= manifest["files"].keys(), "Missing SEO files")
    if "/intake-demo.html" in manifest["files"]:
        require('<meta name="robots" content="noindex,nofollow,noarchive">' in (folder / "intake-demo.html").read_text(), "Missing demo noindex")
        pages.remove(SITE + "/intake-demo.html")
    urls = [e.text for e in ET.parse(folder / "sitemap.xml").iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
    require(sorted(urls) == sorted(pages), "Sitemap mismatch")
    require((folder / "robots.txt").read_text() == ROBOTS, "Unexpected robots policy")
    for url in pages:
        html = (folder / (url[len(SITE)+1:] or "index.html")).read_text()
        require(html.count('rel="canonical"') == 1 and f'rel="canonical" href="{url}"' in html, "Incorrect canonical")
    return manifest


def publish(folder, api=None, verifier=verify, browser=False):
    folder = Path(folder)
    manifest = validate_build(folder)
    api = api or Alibaba()
    # Stable pages are mutable. Snapshot them before writing anything.
    details = sorted(path[1:] for path in manifest["files"] if path.endswith(".html") and path[1:] not in ENTRIES)
    entries = tuple(details) + ("sitemap.xml", "robots.txt") + ENTRIES
    refresh = REFRESH_PATHS + ["/" + key for key in entries if key not in ENTRIES]
    snapshots = {key: api.oss("GET", key) for key in entries}
    try:
        previous = json.loads(snapshots["release.json"][0]) if snapshots["release.json"] else {}
    except (ValueError, TypeError):
        previous = {}
    if not isinstance(previous, dict):
        previous = {}
    previous_revision = previous.get("revision", "")
    previous_files = previous.get("files", {})
    if not isinstance(previous_revision, str) or not re.fullmatch(r"[0-9a-f]{40}", previous_revision) or not isinstance(previous_files, dict):
        previous_files = {}
    changed = False
    try:
        for path in sorted(manifest["files"]):
            key = path.lstrip("/")
            if key not in entries:
                data = (folder / key).read_bytes()
                relative = path.removeprefix(f"/releases/{manifest['revision']}/")
                source = f"/releases/{previous_revision}/{relative}"
                if path.endswith(".mp4") and previous_files.get(source) == manifest["files"][path]:
                    # Reuse identical video bytes inside the same private bucket.
                    # A source ETag condition and the copy result protect integrity.
                    api.oss("PUT", key, content_type=content_type(key), cache_control="private, no-store",
                            copy_source=source.lstrip("/"), copy_etag=hashlib.md5(data).hexdigest().upper())
                    print(f"Reused unchanged video {relative} from the previous release.", flush=True)
                else:
                    api.oss("PUT", key, data, content_type(key), "private, no-store")
        for key in entries:
            changed = True
            api.oss("PUT", key, (folder / key).read_bytes(), content_type(key), "private, no-store")
        api.refresh(refresh)
        verifier(manifest)
    except Exception:
        if changed:
            print("Deployment failed; restoring the previous entry pages.", flush=True)
            try:
                for key in entries:
                    snapshot = snapshots[key]
                    if snapshot is None:
                        api.oss("DELETE", key)
                    else:
                        data, headers = snapshot
                        api.oss("PUT", key, data, headers.get("Content-Type", content_type(key)), "private, no-store")
                api.refresh(refresh)
                session = Client()
                for key, snapshot in snapshots.items():
                    # The retired preview URL redirects at the CDN; it never serves these bytes.
                    if key in ("preview.html", "robots.txt"):
                        continue
                    status, _, body = session.request("/" + key)
                    require(status == (404 if snapshot is None else 200), f"Rollback status failed: {key}")
                    if snapshot is not None:
                        require(sha256(body) == sha256(snapshot[0]), f"Rollback bytes differ: {key}")
                print("Previous entry pages restored and verified.", flush=True)
            except Exception as rollback_error:
                raise RuntimeError("Deployment failed and automatic rollback could not be verified; manual recovery required") from rollback_error
        raise
    print(f"Deployed {manifest['revision']} successfully.", flush=True)
    if browser:
        environment = {**os.environ, "FWH_LIVE_URL": "https://www.fergusonhealth.com", "EXPECTED_REVISION": manifest["revision"]}
        try:
            result = subprocess.run(["npm", "run", "test:live"], env=environment, timeout=660)
            if result.returncode:
                print("::warning::Advisory browser review failed; the release remains published.", flush=True)
        except (OSError, subprocess.TimeoutExpired):
            print("::warning::Advisory browser review could not finish; the release remains published.", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--directory", default="dist")
    parser.add_argument("--browser", action="store_true", help="Run an advisory browser review after publishing; failures do not roll back")
    args = parser.parse_args()
    try:
        publish(args.directory, browser=args.browser)
    except (RuntimeError, KeyError, OSError, ValueError) as error:
        raise SystemExit(str(error)) from None
