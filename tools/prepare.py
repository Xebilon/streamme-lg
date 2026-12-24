#!/usr/bin/env python3
"""Turns the shared StreamMe interface into the LG app's index.html, and writes its appinfo.json.

usage: prepare.py SOURCE.html OUT_DIR VERSION BUILD

- checks that the interface has LG support and no built-in server address
- adds the LG settings (platform, version, build number) at the top of the page
- writes appinfo.json with the version as three numbers: 2.0 -> 2.0.0, 2.0a -> 2.0.1, 2.1b -> 2.1.2
"""
import json, re, sys, pathlib

src, out, ver, build = sys.argv[1], pathlib.Path(sys.argv[2]), sys.argv[3].strip(), int(sys.argv[4] or 0)
html = pathlib.Path(src).read_text(encoding='utf-8')

def stop(msg):
    sys.exit('prepare.py: ' + msg)

if "const IS_LG = window.STREAMME_PLATFORM === 'lg'" not in html:
    stop('this interface has no LG support (check interface.ref)')
if not re.search(r"DEFAULT_SERVER\s*=\s*''", html):
    stop('the interface has a built-in server address; it must be empty in public builds')
m = re.fullmatch(r'(\d+)\.(\d+)([a-z]?)', ver)
if not m:
    stop(f'version.txt must look like 2.0, 2.1 or 2.1a (got {ver!r})')
three = f'{m[1]}.{m[2]}.{(ord(m[3]) - 96) if m[3] else 0}'

setup = ('<script>/* StreamMe for LG */ window.STREAMME_PLATFORM = \'lg\'; '
         f'window.STREAMME_VERSION = {json.dumps(ver)}; window.STREAMME_BUILD = {build};</script>')
at = re.search(r'<meta charset[^>]*>', html, re.I) or re.search(r'<head[^>]*>', html, re.I)
if not at:
    stop('no <head> in the interface')
html = html[:at.end()] + '\n' + setup + html[at.end():]

out.mkdir(parents=True, exist_ok=True)
(out / 'index.html').write_text(html, encoding='utf-8')
info = json.loads(pathlib.Path(__file__).resolve().parent.parent.joinpath('app', 'appinfo.json').read_text(encoding='utf-8'))
info['version'] = three
(out / 'appinfo.json').write_text(json.dumps(info, indent=2) + '\n', encoding='utf-8')
print(f'StreamMe {ver} for LG (app version {three}, build {build}): {len(html):,} bytes')
