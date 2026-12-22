#!/usr/bin/env python3
"""Build the Interview track hub pages from the chapter pages.

Creates, in site/topics/:
  interview-all.html            start page: one card per track with question counts
  interview-<track>-all.html    one page per track; one collapsed block per chapter
                                (id = chapter file name without .html) holding the
                                chapter's interview questions and a link to its
                                30-question bank when one exists

Run after chapters or banks change:  python3 tools/build_interview_hub.py
It reads site/topics.js for track, section, order and title. It does not edit chapters.
"""
import html
import re
from collections import OrderedDict
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / 'site'
TOPICS = SITE / 'topics'
TRACKS = OrderedDict([
    ('Java', ('java', 'Java')),
    ('Selenium', ('selenium', 'Selenium')),
    ('TestNG', ('testng', 'TestNG')),
    ('Playwright', ('playwright', 'Playwright')),
    ('Manual', ('manual', 'Manual Testing')),
    ('TypeScript', ('typescript', 'JavaScript / TypeScript')),
])
INTERVIEW_H2 = re.compile(r'<h2[^>]*>(?:\d+\.\s*)?(?:(?:Senior SDET )?Interview (?:questions|Q&amp;A)|Top \d+ interview questions|Q&amp;A)</h2>', re.I)
BANK_CHIP = re.compile(r'href="(interview-[a-z0-9-]+-qa\.html)"')


def load_topics():
    text = (SITE / 'topics.js').read_text(encoding='utf-8')
    pat = re.compile(r'track:\s*"([^"]+)",\s*section:\s*"([^"]*)",\s*order:\s*(\d+),\s*'
                     r'title:\s*"([^"]+)",\s*file:\s*"([^"]+)"')
    return [dict(track=m[1], section=m[2], order=int(m[3]), title=m[4], file=m[5]) for m in pat.finditer(text)]


def top_sections(t):
    a0 = t.find('<article')
    a1 = t.rfind('</article>')
    if a0 < 0 or a1 < 0:
        return []
    out, depth, start = [], 0, None
    for m in re.finditer(r'<section\b[^>]*>|</section>', t[a0:a1]):
        if m.group().startswith('<section'):
            if depth == 0:
                start = a0 + m.start()
            depth += 1
        else:
            depth -= 1
            if depth == 0:
                out.append(t[start:a0 + m.end()])
    return out


def interview_html(chapter_text):
    for sec in top_sections(chapter_text):
        m = INTERVIEW_H2.search(sec)
        if not m:
            continue
        inner = sec[m.end():sec.rfind('</section>')]
        inner = re.sub(r'<p>\s*<a class="qa-chip"[^>]*>.*?</a>\s*</p>', '', inner, flags=re.S)
        inner = re.sub(r'<a class="qa-chip iq-hub-link"[^>]*>.*?</a>', '', inner, flags=re.S)
        return inner.strip()
    return ''


def bank_questions_html(bank_file):
    """The tier sections of a question bank, with headings demoted for use inside a chapter block."""
    t = (TOPICS / bank_file).read_text(encoding='utf-8')
    parts = []
    for sec in top_sections(t):
        if not re.search(r'<ol\b|<dl\b', sec):
            continue
        inner = sec[sec.find('>') + 1:sec.rfind('</section>')]
        inner = re.sub(r'<h2([^>]*)>(.*?)</h2>', r'<h4\1>\2</h4>', inner, flags=re.S)
        parts.append(inner.strip())
    return '\n'.join(parts)


def count_questions(fragment):
    return len(re.findall(r'<(?:p|li)>\s*<b>|<dt>', fragment))


def bank_links(chapter_files):
    """chapter file -> (bank file, question count).

    A bank belongs to the chapter whose page links to it; otherwise to the
    chapter named in the bank's own "Back to ... Concept Page" link.
    """
    out = {}
    for name in chapter_files:
        path = TOPICS / name
        if not path.exists():
            continue
        m = BANK_CHIP.search(path.read_text(encoding='utf-8'))
        if m and (TOPICS / m[1]).exists():
            out[name] = m[1]
    claimed = set(out.values())
    for bank in sorted(TOPICS.glob('interview-*-qa.html')):
        if bank.name in claimed:
            continue
        t = bank.read_text(encoding='utf-8')
        href = re.search(r'href="([^"#]+\.html)"[^>]*>(?:<span[^>]*>[^<]*</span>)?&larr; Back to', t)
        if href and href[1] in chapter_files:
            out.setdefault(href[1], bank.name)
    return {ch: (bank, count_questions((TOPICS / bank).read_text(encoding='utf-8'))) for ch, bank in out.items()}


HEAD = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#0B0D10">
<title>{title}</title>
<link rel="stylesheet" href="../style.css?v=5.10.37">
</head>
<body>
<div class="wrap">
<p><a href="../index.html">&larr; All topics</a></p>
<article class="iq-hub">
  <span class="tag Interview">Interview</span>
  <h1>{h1}</h1>
'''
FOOT = '''</article>
</div>
<footer>SDET Explainer</footer>
<script src="../app.js?v=5.10.37"></script>
</body>
</html>
'''


def track_tabs(active):
    tabs = ['<a href="interview-all.html"{}>All tracks</a>'.format(' class="active"' if active is None else '')]
    for track, (slug, label) in TRACKS.items():
        cls = ' class="active"' if track == active else ''
        tabs.append(f'<a href="interview-{slug}-all.html"{cls}>{html.escape(label)}</a>')
    return '  <nav class="iq-tabs" aria-label="Interview tracks">' + ''.join(tabs) + '</nav>\n'


def main():
    topics = load_topics()
    banks = bank_links({t['file'] for t in topics if t['track'] in TRACKS})
    totals = OrderedDict()
    for track, (slug, label) in TRACKS.items():
        chapters = [t for t in topics if t['track'] == track and 'cheatsheet' not in t['file']]
        sections = OrderedDict()
        for c in chapters:
            sections.setdefault(c['section'], []).append(c)
        body, chapter_count, inline_total, bank_total = [], 0, 0, 0
        for sec_name, items in sections.items():
            body.append(f'  <section class="iq-section"><h2>{html.escape(sec_name)}</h2>\n')
            for c in items:
                path = TOPICS / c['file']
                if not path.exists():
                    continue
                frag = interview_html(path.read_text(encoding='utf-8'))
                n_inline = count_questions(frag)
                bank = banks.get(c['file'])
                embedded = False
                if not frag and bank:
                    frag = bank_questions_html(bank[0])
                    n_inline = count_questions(frag)
                    embedded = True
                if not frag and not bank:
                    continue
                chapter_count += 1
                inline_total += n_inline
                bank_total += bank[1] if (bank and not embedded) else 0
                stem = c['file'][:-5]
                meta = []
                if n_inline:
                    meta.append(f'{n_inline} questions')
                if bank and not embedded:
                    meta.append(f'+ {bank[1]} in the question bank')
                links = [f'<a class="qa-chip" href="{c["file"]}">Open the chapter &rarr;</a>']
                if bank and not embedded:
                    links.append(f'<a class="qa-chip" href="{bank[0]}"><span class="tag Interview">Interview</span>'
                                 f'{bank[1]}-question bank &rarr;</a>')
                body.append(
                    f'    <details class="iq-chapter code-details" id="{stem}">'
                    f'<summary><h3>{html.escape(c["title"])}</h3>'
                    f'<span class="code-details-hint">{" ".join(meta)}</span></summary>\n'
                    f'      <div class="code-details-body">\n{frag}\n'
                    f'        <p class="iq-links">{" ".join(links)}</p>\n      </div></details>\n')
            body.append('  </section>\n')
        totals[track] = (slug, label, chapter_count, inline_total, bank_total)
        page = HEAD.format(title=f'{label} Interview Questions | SDET Explainer',
                           h1=f'{html.escape(label)} Interview Questions')
        more = f', and the linked question banks add {bank_total} more' if bank_total else ''
        page += (f'  <p class="def">Every {html.escape(label)} interview question on the site, in syllabus order. '
                 f'{chapter_count} chapters hold {inline_total} questions with spoken-style answers{more}. '
                 f'Each chapter is collapsed; open one to read its questions.</p>\n')
        page += track_tabs(track) + ''.join(body) + FOOT
        (TOPICS / f'interview-{slug}-all.html').write_text(page, encoding='utf-8')

    start = HEAD.format(title='Interview Questions by Track | SDET Explainer', h1='Interview Questions by Track')
    grand = sum(v[3] + v[4] for v in totals.values())
    start += (f'  <p class="def">All interview questions on the site, grouped by track: {grand} questions with answers '
              f'written to be spoken in an interview. Choose a track, then open a chapter.</p>\n')
    start += track_tabs(None) + '  <div class="iq-cards">\n'
    for track, (slug, label, ch, inl, bk) in totals.items():
        bank_part = f' &middot; {bk} more in question banks' if bk else ''
        start += (f'    <a class="iq-card" href="interview-{slug}-all.html"><b>{html.escape(label)}</b>'
                  f'<span>{ch} chapters &middot; {inl} questions{bank_part}</span></a>\n')
    start += '  </div>\n' + FOOT
    (TOPICS / 'interview-all.html').write_text(start, encoding='utf-8')
    for track, v in totals.items():
        print(f'{track}: {v[2]} chapters, {v[3]} chapter questions, {v[4]} bank questions')


if __name__ == '__main__':
    main()
