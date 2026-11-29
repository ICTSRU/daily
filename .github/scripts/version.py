#!/usr/bin/env python3
"""ICTD Daily Check — version helper (autoversion v1.0)

One version number (X.Y, single digit after the dot; after x.9 comes (x+1).0) is kept in sync in:
  apps-script/Code.gs    header line + const APP_VERSION
  apps-script/Index.html <title>, header badge, footer "Version X.Y", END OF marker
  index.html             <meta name="version"> + CONFIG.VERSION (GitHub sign-in page)
  README.md              first title line
  CHANGELOG.md           a "## vX.Y — date" entry at the top

Commands
  current            print the version in apps-script/Code.gs
  next  [X.Y]        print the version after X.Y (default: current)
  set   X.Y [note]   write X.Y everywhere; add a CHANGELOG entry (with the note) if X.Y has none
  check              exit 1 if any place disagrees with Code.gs
"""
import datetime, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
V = r'(\d+\.\d)'

# (file, regex with ONE version group, required?)
SPOTS = [
    ('apps-script/Code.gs',    r"( \*  ICTD Daily Check Report — v)" + V + r"(\s)", True),
    ('apps-script/Code.gs',    r"(const APP_VERSION\s*=\s*')" + V + r"(')", True),
    ('apps-script/Index.html', r"(<title>ICTD Daily Check Report — v)" + V + r"(</title>)", True),
    ('apps-script/Index.html', r'(class="version-badge">v)' + V + r'(<)', True),
    ('apps-script/Index.html', r"(ICTD Daily Check Report — Version )" + V + r"( ·)", True),
    ('apps-script/Index.html', r"(<!-- END OF Index\.html v)" + V + r"( -->)", True),
    ('index.html',             r'(<meta name="version" content=")' + V + r'(">)', True),
    ('index.html',             r'(VERSION:\s*")' + V + r'(",)', True),
    ('README.md',              r"(\A# ICTD Daily Check Report — v)" + V + r"(\b)", False),
]

def read(rel):
    with open(os.path.join(ROOT, rel), encoding='utf-8') as f:
        return f.read()

def write(rel, s):
    with open(os.path.join(ROOT, rel), 'w', encoding='utf-8', newline='') as f:
        f.write(s)

def current():
    m = re.search(SPOTS[1][1], read('apps-script/Code.gs'))
    if not m:
        sys.exit("::error::APP_VERSION not found in apps-script/Code.gs")
    return m.group(2)

def valid(v):
    return re.fullmatch(r'\d+\.\d', v or '') is not None

def nxt(v):
    major, minor = (int(x) for x in v.split('.'))
    return f'{major + 1}.0' if minor == 9 else f'{major}.{minor + 1}'

def key(v):
    return tuple(int(x) for x in v.split('.'))

def check():
    want, bad = current(), []
    for rel, rx, req in SPOTS:
        if not os.path.exists(os.path.join(ROOT, rel)):
            if req: bad.append(f'{rel}: file missing')
            continue
        found = [m.group(2) for m in re.finditer(rx, read(rel), re.M)]
        if not found and req: bad.append(f'{rel}: version marker not found ({rx[:40]}…)')
        bad += [f'{rel}: v{f} (expected v{want})' for f in found if f != want]
    if f'## v{want}' not in read('CHANGELOG.md'):
        bad.append(f'CHANGELOG.md: no "## v{want}" entry')
    return want, bad

def set_version(v, note=''):
    if not valid(v):
        sys.exit(f'::error::"{v}" is not a valid version — use X.Y with one digit after the dot (after x.9 comes (x+1).0)')
    for rel, rx, req in SPOTS:
        if not os.path.exists(os.path.join(ROOT, rel)): continue
        s = read(rel)
        s2 = re.sub(rx, lambda m: m.group(1) + v + m.group(3), s, flags=re.M)
        if s2 != s: write(rel, s2)
    log = read('CHANGELOG.md')
    if f'## v{v}' not in log:
        today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3)))   # Riyadh
        lines = [l.strip() for l in (note or '').splitlines() if l.strip() and not l.lower().startswith(('co-authored-by', 'claude-session'))]
        body = '\n'.join(f'- {l.lstrip("-• ").strip()}' for l in lines) or '- Update.'
        entry = f'## v{v} — {today:%Y-%m-%d} (auto-versioned)\n{body}\n\n'
        m = re.search(r'^## v', log, re.M)
        log = (log[:m.start()] + entry + log[m.start():]) if m else (log.rstrip() + '\n\n' + entry)
        write('CHANGELOG.md', log)

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'current'
    if cmd == 'current':
        print(current())
    elif cmd == 'next':
        print(nxt(sys.argv[2] if len(sys.argv) > 2 else current()))
    elif cmd == 'set':
        set_version(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else '')
    elif cmd == 'check':
        v, bad = check()
        if bad:
            print('\n'.join('::error::' + b for b in bad)); sys.exit(1)
        print(f'v{v} — all version markers agree')
    elif cmd == 'compare':          # compare OLD NEW → prints same | up | down
        a, b = sys.argv[2], sys.argv[3]
        print('same' if a == b else ('up' if key(b) > key(a) else 'down'))
    else:
        sys.exit(__doc__)
