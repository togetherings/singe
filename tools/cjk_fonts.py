#!/usr/bin/env python3
"""Make the game's small fonts for names in Japanese, Korean, and Chinese (fonts/singe-*.woff2): each holds only the
characters the maps' "native" names use, so all four together are a few dozen KB instead of megabytes. Phones and
computers without these scripts show the names with them; the others use their own fonts first (index.html).

    pip install fonttools brotli
    python3 tools/cjk_fonts.py FONTS_FOLDER

FONTS_FOLDER has Noto Sans CJK's "subset" fonts (SIL Open Font License; github.com/notofonts/noto-cjk, folder
Sans/SubsetOTF): NotoSansJP-Regular.otf, NotoSansKR-Regular.otf, NotoSansTC-Regular.otf, NotoSansSC-Regular.otf.
One font for each language, because the same character is drawn differently in Japan, Korea, Taiwan, and China.
The characters are read from every maps/*/settings.js: each { 'ja': '...', 'ko': '...', 'zh-Hant': '...',
'zh-Hans': '...' } in a "native" setting. Run it again after changing a name. (Russian needs no font of its own:
Cyrillic is in nearly every device's fonts.)
"""
import glob
import io
import os
import re
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS = {'ja': 'NotoSansJP-Regular.otf', 'ko': 'NotoSansKR-Regular.otf',
         'zh-Hant': 'NotoSansTC-Regular.otf', 'zh-Hans': 'NotoSansSC-Regular.otf'}
OUT = {'ja': 'singe-ja.woff2', 'ko': 'singe-ko.woff2', 'zh-Hant': 'singe-zh-hant.woff2', 'zh-Hans': 'singe-zh-hans.woff2'}


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    chars = {k: set() for k in FONTS}
    for path in glob.glob(os.path.join(ROOT, 'maps', '*', 'settings.js')):
        text = open(path, encoding='utf-8').read()
        for lang, value in re.findall(r"'?(ja|ko|zh-Hant|zh-Hans)'?\s*:\s*'([^']*)'", text):
            chars[lang].update(c for c in value if ord(c) > 0x2000)
    os.makedirs(os.path.join(ROOT, 'fonts'), exist_ok=True)
    total = 0
    for lang, src in FONTS.items():
        if not chars[lang]:
            continue
        font = TTFont(os.path.join(sys.argv[1], src))
        opts = subset.Options()
        opts.flavor = 'woff2'
        opts.layout_features = ['*']
        opts.name_IDs = ['*']                      # (the licence and copyright lines stay in the font)
        opts.notdef_outline = True
        sub = subset.Subsetter(opts)
        sub.populate(text=''.join(sorted(chars[lang])))
        sub.subset(font)
        buf = io.BytesIO()
        font.flavor = 'woff2'
        font.save(buf)
        out = os.path.join(ROOT, 'fonts', OUT[lang])
        with open(out, 'wb') as fh:
            fh.write(buf.getvalue())
        total += len(buf.getvalue())
        print('%-8s %3d characters  %6d bytes  %s' % (lang, len(chars[lang]), len(buf.getvalue()), os.path.relpath(out, ROOT)))
    print('total %d bytes' % total)


if __name__ == '__main__':
    main()
