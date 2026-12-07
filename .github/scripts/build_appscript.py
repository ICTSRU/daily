#!/usr/bin/env python3
"""Encode src/AppScript.js into apps-script/AppScript.html (Base64 chunks inside `var P = [...]`).

Apps Script's HTML templating can mangle raw JavaScript, so the page logic ships Base64-encoded and is decoded
in the browser. Edit src/AppScript.js only; this script (run by the pipeline) rebuilds the HTML file.
Usage: build_appscript.py [--check]   (--check: exit 1 if AppScript.html is out of date)
"""
import base64, os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC  = os.path.join(ROOT, 'src', 'AppScript.js')
OUT  = os.path.join(ROOT, 'apps-script', 'AppScript.html')
CODE = os.path.join(ROOT, 'apps-script', 'Code.gs')

# v5.1 — page logic = src/AppScript.js + src/i18n.js (Arabic + dark mode), joined in this order
SRCS = [SRC] + [os.path.join(ROOT, 'src', f) for f in ('i18n.js',) if os.path.exists(os.path.join(ROOT, 'src', f))]
src = b'\n'.join(open(f, 'rb').read() for f in SRCS)
ver = re.search(r"const APP_VERSION\s*=\s*'([\d.]+)'", open(CODE, encoding='utf-8').read()).group(1)
html = open(OUT, encoding='utf-8').read()
i = html.index('var P = [') + len('var P = ['); j = html.index('];', i)
b = base64.b64encode(src).decode()
new = html[:i] + '\n' + ',\n'.join('"%s"' % b[k:k + 903] for k in range(0, len(b), 903)) + '\n' + html[j:]
new = re.sub(r'(ICTD Daily Check — AppScript v)[\d.]+', r'\g<1>' + ver, new)
new = re.sub(r'(<!-- END OF AppScript\.html v)[\d.]+( -->)', r'\g<1>' + ver + r'\g<2>', new)
# self-check: decode what we wrote
seg = new[new.index('var P = ['):new.index('];', new.index('var P = ['))]
assert base64.b64decode(''.join(re.findall(r'"([A-Za-z0-9+/=]+)"', seg))) == src, 'round-trip failed'
if '--check' in sys.argv:
    if new != html: sys.exit('::error::apps-script/AppScript.html is out of date — run .github/scripts/build_appscript.py')
    print('AppScript.html is up to date')
else:
    if new != html: open(OUT, 'w', encoding='utf-8', newline='').write(new); print(f'AppScript.html rebuilt from src/AppScript.js (v{ver})')
    else: print('AppScript.html already up to date')
