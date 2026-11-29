#!/usr/bin/env python3
"""Security hardening for every HTML page on the site.

Run from the repository folder after adding or changing pages:

    python3 tools/harden.py

It is safe to run many times. For each .html file it:
  * adds a Content-Security-Policy and a Referrer-Policy <meta> tag
    (GitHub Pages cannot send security headers, so they go in the page);
  * points d3, markmap and three.js at the copies in assets/vendor/
    instead of the public CDN, so no outside server can inject code.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MARK = 'data-hardened'

CSP = "; ".join([
    "default-src 'self'",
    # 'unsafe-inline' is needed because the simulations keep their code inside
    # the page; scripts from any other website are still blocked.
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob: https:",
    "media-src 'self' blob:",
    # localhost:3000 is the optional local helper server for chat.html
    "connect-src 'self' http://localhost:3000",
    "worker-src 'self' blob:",
    "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
])

HEAD_TAGS = (f'<meta http-equiv="Content-Security-Policy" content="{CSP}" {MARK}>\n'
             f'<meta name="referrer" content="strict-origin-when-cross-origin" {MARK}>\n')

CDN = 'https://cdn.jsdelivr.net/npm/'
VENDOR = {
    'd3@7.9.0/dist/d3.min.js': 'd3@7.9.0/d3.min.js',
    'markmap-view@0.18.10/dist/browser/index.js': 'markmap-view@0.18.10/index.js',
    'markmap-toolbar@0.18.10/dist/index.js': 'markmap-toolbar@0.18.10/index.js',
    'markmap-toolbar@0.18.10/dist/style.css': 'markmap-toolbar@0.18.10/style.css',
    'three@0.170.0/build/three.module.js': 'three@0.170.0/three.module.min.js',
    'three@0.170.0/examples/jsm/': 'three@0.170.0/addons/',
    'three@0.160.0/build/three.module.js': 'three@0.160.0/three.module.min.js',
    'three@0.160.0/examples/jsm/': 'three@0.160.0/addons/',
}


def harden(path):
    with open(path, encoding='utf-8') as f:
        s = f.read()
    orig = s
    rel = os.path.relpath(path, ROOT)
    base = '../' * rel.count(os.sep)

    for cdn, local in VENDOR.items():
        s = s.replace(CDN + cdn, base + 'assets/vendor/' + local)

    # replace an older copy of the tags so policy changes take effect
    s = re.sub(r'<meta[^>]*\b' + MARK + r'>\n?', '', s)
    m = re.search(r'<meta charset=[^>]*>\n?', s, re.I) or re.search(r'<head[^>]*>\n?', s, re.I)
    if m:
        insert = HEAD_TAGS if m.group(0).endswith('\n') else '\n' + HEAD_TAGS
        s = s[:m.end()] + insert + s[m.end():]

    if CDN in s:
        print('  note: unlisted CDN file left in', rel, file=sys.stderr)
    if s != orig:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(s)
        return True
    return False


if __name__ == '__main__':
    changed = 0
    for dirpath, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if not d.startswith('.') and d != 'vendor']
        for name in files:
            if name.lower().endswith('.html'):
                changed += harden(os.path.join(dirpath, name))
    print('pages updated:', changed)
