#!/usr/bin/env python3
"""Turn a book file into the plain text the table reads.

One paragraph per line, blank line between paragraphs — that is the only
format books.ts understands. Everything that is not the book (imprint pages,
table of contents, translator's afterword, footnotes, page numbers, separators)
is dropped here rather than in the server, because a book arrives in a
different shape every time.

Usage:
  ingest_book.py IN OUT --start '第一章' --end '译后记' [--toc]

  --start / --end  a line matching this regex begins / ends the body.
                   If omitted the whole file is body.
  --toc            the input begins with a 目录; skip until the last 目录 entry
                   is passed (works for files that list chapters up front).
"""

import argparse
import html
import re
import sys
import zipfile
from pathlib import Path

JUNK = [
    r'^图书在版编目', r'^ISBN', r'^Ⅰ', r'^Ⅱ', r'^Ⅲ', r'^\s*[\u4e00-\u9fa5]{1,6}\s*/\s*（',
    r'^一?\s*[ⅠⅡⅢⅣ]', r'^中国版本图书馆', r'^责任编辑', r'^文字编辑', r'^封面设计',
    r'^出版发行', r'^地\s*址', r'^邮\s*编', r'^网\s*址', r'^经\s*销', r'^印\s*刷',
    r'^开\s*本', r'^字\s*数', r'^印\s*张', r'^印\s*数', r'^定\s*价', r'^版\s*次',
    r'^页\s*数', r'^插\s*页', r'^装\s*帧', r'^策\s*划', r'^产品经理', r'^出品',
    r'^www\.', r'^http', r'^[（(]?[京沪粤浙苏川][）)]?', r'^\d{4}年\d{1,2}月',
    r'^第?\s*\d+\s*版', r'^版权所有', r'^All rights reserved', r'^Copyright',
    r'^Produced by', r'^Transcribed', r'^E-?text prepared', r'^Updated editions',
    r'^End\s*$', r'^出版\s', r'^发行', r'^制版', r'^邮', r'^策划人', r'更多小说', r'QQ群', r'^中安读书', r'^[\u4e00-\u9fa5]{2,4}\s*译\s*$', r'^这篇小说完成于', r'^译\s*者\s*$', r'\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}\s*$', r'支付宝', r'领红包', r'最高99元', r'小伙伴', r'每天可以领',  r'本作品来自互联网', r'版权归原作者', r'请购买正版',
    r'^︵|^︶|^[~～]{3,}', r'^－', r'^This website includes information about Project Gutenberg',
    r'^Section \d+\. ', r'^End of the Project Gutenberg', r'^START OF (THE|THIS) PROJECT',
    r'^This eBook is for the use', r'^most other parts of the world', r'^whatsoever\.',
    r'^of the Project Gutenberg License', r'^at www\.gutenberg\.org', r'^If you are not located',
    r'^The Project Gutenberg eBook', r'^Project Gutenberg', r'^\{.*\^paragraph', r'^\[Illustration',
    r'^PLEASE READ THIS', r'^LIMITED WARRANTY', r'^LIABILITY, BREACH', r'^LIABILITY\.', r'^INCIDENTAL DAMAGES',
    r'^OTHER WARRANTIES', r'^TRADEMARK OWNER', r'^INDEMNIFY', r'^You may copy it',
]
HEADING = re.compile(r'^(第[一二三四五六七八九十百零]+[章节卷部篇回]|目\s*录|序\s*$|前\s*言|引\s*言|译后记|后\s*记|附\s*录|参考文献|索\s*引)$')


def from_epub(path: Path) -> str:
    z = zipfile.ZipFile(path)
    opf = next(n for n in z.namelist() if n.endswith('.opf'))
    base = opf.rsplit('/', 1)[0] + '/' if '/' in opf else ''
    opf_text = z.read(opf).decode('utf-8', 'ignore')
    # reading order comes from the spine, not the file names
    order = re.findall(r'<itemref[^>]+idref="([^"]+)"', opf_text)
    ids = dict(re.findall(r'<item[^>]+id="([^"]+)"[^>]+href="([^"]+)"', opf_text))
    ids.update({k: v for v, k in re.findall(r'<item[^>]+href="([^"]+)"[^>]+id="([^"]+)"', opf_text)})
    out = []
    for ref in order:
        href = ids.get(ref)
        if not href:
            continue
        name = base + href if not href.startswith('/') else href.lstrip('/')
        if name not in z.namelist():
            continue
        out.append(html_to_text(z.read(name).decode('utf-8', 'ignore')))
    return '\n\n'.join(out)


def html_to_text(raw: str) -> str:
    raw = re.sub(r'(?is)<(script|style|head)[^>]*>.*?</\1>', '', raw)
    raw = re.sub(r'(?i)<br\s*/?>', '\n', raw)
    raw = re.sub(r'(?i)</(p|div|h\d|li|blockquote|tr)>', '\n\n', raw)
    raw = re.sub(r'<[^>]+>', '', raw)
    return html.unescape(raw)


def clean(text: str) -> str:
    text = text.replace('\r\n', '\n').replace('\xa0', ' ')
    text = re.sub(r'[\ue000-\uf8ff]', '', text)          # private-use glyphs from the exporter
    text = re.sub(r'\s+c:\d+\s*$', '', text, flags=re.M)  # reading-app note counters
    text = re.sub(r'\[\d+\]|［\d+］', '', text)      # footnote markers
    lines, out = text.split('\n'), []
    for line in lines:
        s = re.sub(r'[ \t\u3000]+', ' ', line).strip()
        if not s:
            out.append('')
            continue
        if re.fullmatch(r'[\*\-—·\s]+', s):        # * * * separators
            continue
        if re.fullmatch(r'\d{1,4}', s):            # page numbers
            continue
        if re.match(r'^\[\d+\]|^［\d+］', s):       # footnote bodies
            continue
        if any(re.search(p, s) for p in JUNK):
            continue
        out.append(s)
    return '\n'.join(out)


def paragraphs(text: str) -> list[str]:
    text = re.sub(r'\n{3,}', '\n\n', text)
    out = []
    for block in re.split(r'\n\s*\n', text):
        one = re.sub(r'\s+', ' ', block).strip()
        if not one:
            continue
        if re.fullmatch(r'[一二三四五六七八九十百]+|\d+|[IVXLC]+\.?', one):  # section numbers
            continue
        out.append(one)
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('src')
    ap.add_argument('out')
    ap.add_argument('--start', default=None)
    ap.add_argument('--end', default=None)
    ap.add_argument('--report', action='store_true')
    ap.add_argument('--encoding', default='utf-8')
    ap.add_argument('--nth', type=int, default=1)
    ap.add_argument('--strip-headings', action='store_true')
    ap.add_argument('--cut-tail', default=None)
    ap.add_argument('--cut-tail-run', type=int, default=3)
    ap.add_argument('--split-long', type=int, default=0)
    ap.add_argument('--strip-titles', action='store_true')
    a = ap.parse_args()

    src = Path(a.src)
    text = from_epub(src) if src.suffix.lower() == '.epub' else src.read_text(encoding=a.encoding, errors='ignore')
    if src.suffix.lower() == '.md':
        text = re.sub(r'(?m)^#{1,6}\s*', '', text)
        text = re.sub(r'(\*\*|__|\*|`)', '', text)

    lines = clean(text).split('\n')
    if a.start:
        hits = [i for i, l in enumerate(lines) if re.search(a.start, l)]
        if len(hits) < a.nth:
            sys.exit(f'start marker not found: {a.start} (nth {a.nth})')
        lines = lines[hits[a.nth - 1] + 1:]   # the marker line itself is a heading, not text
    if a.end:
        idx = next((i for i, l in enumerate(lines) if re.search(a.end, l)), None)
        if idx is None:
            sys.exit(f'end marker not found: {a.end}')
        lines = lines[:idx]

    if a.strip_headings:
        lines = [l for l in lines if not re.match(r'^第[一二三四五六七八九十百零]+[章节卷部篇回]', l.strip()) or len(l.strip()) > 20]

    paras = paragraphs('\n'.join(lines))
    if a.strip_titles:
        # A chapter title is a short line with no sentence ending; a short line
        # of speech ends in 。！？ and stays.
        paras = [p for p in paras if not (len(p) <= 14 and not re.search(r'[。！？：]', p))]
    if a.split_long:
        # Exported markdown often has one enormous block per chapter; a table
        # reads better in paragraphs of a page or so.
        split = []
        for para in paras:
            if len(para) <= a.split_long:
                split.append(para)
                continue
            buf = ''
            for sentence in re.split(r'(?<=[。！？；…])', para):
                if buf and len(buf) + len(sentence) > a.split_long:
                    split.append(buf)
                    buf = sentence
                else:
                    buf += sentence
            if buf:
                split.append(buf)
        paras = split
    if a.cut_tail:
        # A glossary or note block is several entries in a row, all of the same
        # shape; one stray "term: gloss" inside the novel must not end the book.
        start_at = int(len(paras) * 0.5)
        cut = None
        for i in range(start_at, len(paras)):
            if all(re.search(a.cut_tail, paras[j]) for j in range(i, min(i + a.cut_tail_run, len(paras)))):
                cut = i
                break
        if cut is None:
            sys.exit(f'cut-tail marker not found in the last half: {a.cut_tail}')
        paras = paras[:cut]
    body = '\n\n'.join(paras) + '\n'
    Path(a.out).write_text(body, encoding='utf-8')

    print(f'{a.out}: {len(paras)} paragraphs, {len(body)} chars')
    if a.report:
        print('  first:', paras[0][:70])
        print('  last :', paras[-1][:70])
        print('  headings kept:', [p for p in paras if HEADING.match(p)][:8])


if __name__ == '__main__':
    main()
