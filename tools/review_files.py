#!/usr/bin/env python3
"""Make the review files of SINGE's draft languages: docs/translations/<code>.csv, one per language.

    python3 tools/review_files.py           writes them
    python3 tools/review_files.py --check   exits with an error if they are out of date (needs EduGame Kit installed)

Each file has one row per piece of text, with the English beside the draft, so a reviewer needs nothing else: open
it in a spreadsheet (LibreOffice, Excel, Google Sheets), read each row, and write a better wording in "Suggestion"
where the draft is wrong or unnatural. docs/LANGUAGES.md explains the review. Only the drafts are listed: the
languages whose lang/<code>.json has "_draft". Standard library only (and Node, for the Continents map's settings).
"""
import csv
import glob
import io
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'docs', 'translations')


def settings_of(folder):
    """A map's settings (or the place catalogue), as Node reads them."""
    if folder == 'places':
        path, expr = os.path.join(ROOT, 'maps', 'places', 'places.js'), 'window.GeoPlaces'
    else:
        path, expr = os.path.join(ROOT, 'maps', folder, 'settings.js'), 'window.GeoMapSettings[0]'
    js = 'global.window = {}; require(%s); console.log(JSON.stringify(%s));' % (json.dumps(path), expr)
    return json.loads(subprocess.check_output(['node', '-e', js]))


def flat(d, prefix=''):
    """A language file as (key, text) pairs; a list or a plural set becomes several rows."""
    for k, v in d.items():
        if k.startswith('_'):
            continue
        key = prefix + k
        if isinstance(v, dict):
            yield from flat(v, key + '.')
        elif isinstance(v, list):
            for i, x in enumerate(v):
                if isinstance(x, dict):
                    yield from flat(x, '%s.%d.' % (key, i))
                else:
                    yield '%s.%d' % (key, i), x
        else:
            yield key, v


def english_of_map(folder):
    """The English text of a map, laid out like its lang/<code>.json (name, blurb, variants, regions, learn...)."""
    s = settings_of(folder)
    out = {}
    if folder == 'places':
        out['regions'] = {}
        for n, r in s.items():
            e = {'name': n}
            if r.get('capital', {}).get('name'):
                e['capital'] = r['capital']['name']
            if r.get('info'):
                e['info'] = r['info']
            out['regions'][n] = e
        return out
    for k in ('name', 'blurb', 'credit'):
        if s.get(k):
            out[k] = s[k]
    out['variants'] = {k: {'name': v.get('name'), 'blurb': v.get('blurb')} for k, v in (s.get('variants') or {}).items()}
    out['insets'] = {k: v.get('title') for k, v in (s.get('insets') or {}).items() if isinstance(v, dict)}
    regions = {}
    for n, r in (s.get('regions') or {}).items():
        regions[n] = {'name': n, 'capital': (r.get('capital') or {}).get('name'), 'info': r.get('info')}
    for n, g in (s.get('groups') or {}).items():
        regions[n] = {'name': n, 'a': g.get('a'), 'b': g.get('b'), 'c': g.get('c')}
    out['regions'] = regions
    if s.get('learn'):
        out['learn'] = dict(s['learn'])
        if s['learn'].get('lanes'):
            out['learn']['lane_names'] = [lane.get('text') for lane in s['learn']['lanes']]
    if s.get('models'):
        out['models'] = {m['id']: {k: m.get(k) for k in ('title', 'short', 'add', 'a', 'b', 'c')} for m in s['models']}
    return out


def kit_words():
    """The kit's own English words (kit.*), from its helper, if the kit is installed."""
    try:
        import edugame
        text = open(os.path.join(os.path.dirname(edugame.__file__), 'runtime', 'edugame.js'), encoding='utf-8').read()
    except (ImportError, OSError):
        return {}
    block = text[text.index('en: {', text.index('KIT_WORDS')):]
    block = block[:block.index('\n    fr:')]
    return dict(re.findall(r'"(kit\.[a-z_]+)": "((?:[^"\\]|\\.)*)"', block))


def rows_for(code):
    rows = []
    en = dict(kit_words())
    en.update(json.load(open(os.path.join(ROOT, 'lang', 'en.json'), encoding='utf-8')))
    notes = en.get('_notes', {})
    draft = json.load(open(os.path.join(ROOT, 'lang', code + '.json'), encoding='utf-8'))
    for key, text in flat(draft):
        base = key.rsplit('.', 1)
        src = en.get(key)
        if src is None and base[0] in en and isinstance(en[base[0]], dict):
            src = en[base[0]].get(base[1]) or en[base[0]].get('other')
        rows.append(['lang/%s.json' % code, key, src or '', text, '', notes.get(key, notes.get(base[0], ''))])
    for path in sorted(glob.glob(os.path.join(ROOT, 'maps', '*', 'lang', code + '.json'))):
        folder = path.split(os.sep)[-3]
        english = english_of_map(folder)
        for key, text in flat(json.load(open(path, encoding='utf-8'))):
            src = english_text(english, key)
            rows.append(['maps/%s/lang/%s.json' % (folder, code), key, src or '', text, '', ''])
    return rows


def english_text(english, key):
    """The English for a key of a map's language file. Region names can hold dots, so regions are matched by name."""
    if key.startswith('regions.'):
        rest = key[len('regions.'):]
        names = [n for n in english.get('regions', {}) if rest.startswith(n + '.')]
        if not names:
            return None
        n = max(names, key=len)
        return (english['regions'][n] or {}).get(rest[len(n) + 1:])
    d = english
    for part in key.split('.'):
        if isinstance(d, list):
            d = d[int(part)] if part.isdigit() and int(part) < len(d) else None
        elif isinstance(d, dict):
            d = d.get(part)
        if d is None:
            return None
    return d if isinstance(d, str) else None


def csv_text(rows):
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator='\n')
    w.writerow(['File', 'Key', 'English', 'Draft', 'Suggestion', 'Note for translators'])
    w.writerows(rows)
    return '﻿' + buf.getvalue()           # (the mark makes spreadsheet programs read the file as UTF-8)


def main():
    drafts = []
    for path in sorted(glob.glob(os.path.join(ROOT, 'lang', '*.json'))):
        d = json.load(open(path, encoding='utf-8'))
        if d.get('_draft'):
            drafts.append(os.path.basename(path)[:-5])
    files = {code + '.csv': csv_text(rows_for(code)) for code in drafts}
    if '--check' in sys.argv:
        stale = [f for f, t in files.items() if not os.path.exists(os.path.join(OUT, f))
                 or open(os.path.join(OUT, f), encoding='utf-8', newline='').read() != t]
        if stale:
            sys.exit('docs/translations/%s out of date: run python3 tools/review_files.py' % ', '.join(stale))
        print('docs/translations is up to date.')
        return
    os.makedirs(OUT, exist_ok=True)
    for f, t in files.items():
        open(os.path.join(OUT, f), 'w', encoding='utf-8', newline='').write(t)
        print('wrote docs/translations/%s: %d rows' % (f, t.count('\n') - 1))


if __name__ == '__main__':
    main()
