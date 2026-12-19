#!/usr/bin/env python3
"""Per-page content metrics for shengyuanpeptides.com (audit 2026-12-19).

Reads dist/ (built after the 2026-12-06 HEAD a86e9cb), writes
docs/audit-2026-12/page-metrics.csv and prints summary tables.
"""
import csv, json, re, html
from pathlib import Path
from collections import Counter

ROOT = Path('/home/ubuntu/work/shengyuanpeptides.com')
DIST = ROOT / 'dist'
OUT = ROOT / 'docs/audit-2026-12'
OUT.mkdir(parents=True, exist_ok=True)

SITE = 'shengyuanpeptides.com'


def strip_tags(s):
    s = re.sub(r'<script.*?</script>', ' ', s, flags=re.S | re.I)
    s = re.sub(r'<style.*?</style>', ' ', s, flags=re.S | re.I)
    s = re.sub(r'<[^>]+>', ' ', s)
    return html.unescape(re.sub(r'\s+', ' ', s)).strip()


def main_text(htmltext):
    m = re.search(r'<main\b.*?</main>', htmltext, flags=re.S | re.I)
    seg = m.group(0) if m else htmltext
    return strip_tags(seg)


def jsonld_types(htmltext):
    types = []
    for m in re.finditer(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', htmltext, flags=re.S):
        try:
            data = json.loads(m.group(1))
        except Exception:
            continue
        nodes = data.get('@graph', [data]) if isinstance(data, dict) else data
        for n in nodes if isinstance(nodes, list) else [nodes]:
            t = n.get('@type') if isinstance(n, dict) else None
            if isinstance(t, list):
                types += t
            elif t:
                types.append(t)
    return types


def main():
    rows = []
    for f in sorted(DIST.rglob('index.html')):
        rel = '/' + str(f.parent.relative_to(DIST)).replace('\\', '/') + '/'
        rel = '/' if rel == '/./' else rel
        s = f.read_text(errors='ignore')
        title = re.search(r'<title[^>]*>(.*?)</title>', s, flags=re.S | re.I)
        title = html.unescape(re.sub(r'\s+', ' ', title.group(1)).strip()) if title else ''
        desc = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']*)', s, flags=re.I)
        if not desc:
            desc = re.search(r'<meta[^>]+content=["\']([^"\']*)["\'][^>]+name=["\']description["\']', s, flags=re.I)
        desc = html.unescape(desc.group(1)) if desc else ''
        h1 = re.findall(r'<h1[^>]*>(.*?)</h1>', s, flags=re.S | re.I)
        h1 = strip_tags(h1[0]) if h1 else ''
        txt = main_text(s)
        words = len(txt.split())
        h2 = len(re.findall(r'<h2\b', s, flags=re.I))
        tables = len(re.findall(r'<table\b', s, flags=re.I))
        faqs = len(re.findall(r'"@type"\s*:\s*"Question"', s))
        types = jsonld_types(s)
        # external links (exclude own host, mailto, tel, wa.me, javascript)
        ext = []
        for hm in re.finditer(r'<a\b[^>]*\bhref=["\']([^"\']+)["\']', s, flags=re.I):
            href = hm.group(1)
            if href.startswith('http') and SITE not in href:
                ext.append(href)
        ext_dom = sorted(set(re.sub(r'^https?://(www\.)?([^/]+).*$', r'\2', u) for u in ext))
        stance = bool(re.search(r'In our view|Our view|My view|We would|Our position|our recommendation', txt, re.I))
        dates = re.findall(r'"date(?:Published|Modified)"\s*:\s*"([^"]+)"', s)
        author = re.findall(r'"author"\s*:\s*\{[^}]*"name"\s*:\s*"([^"]+)"', s)
        rows.append(dict(path=rel, title=title, tlen=len(title), desc=desc, dlen=len(desc), h1=h1,
                         words=words, h2=h2, tables=tables, faqs=faqs,
                         ext_links=len(ext), ext_domains='|'.join(ext_dom[:8]),
                         stance=int(stance), schema=';'.join(sorted(set(types))),
                         dates=';'.join(sorted(set(dates))), author=';'.join(sorted(set(author)))))
    keys = list(rows[0].keys())
    with open(OUT / 'page-metrics.csv', 'w', newline='', encoding='utf-8') as fp:
        w = csv.DictWriter(fp, fieldnames=keys)
        w.writeheader()
        w.writerows(rows)
    print('wrote', OUT / 'page-metrics.csv', len(rows))
    # summary
    def fam(p):
        seg = [x for x in p.split('/') if x]
        return seg[0] if seg else '(home)'
    fam_rows = {}
    for r in rows:
        fam_rows.setdefault(fam(r['path']), []).append(r)
    print('\nfamily n / median words / median h2 / tables sum / faq pages / ext>0 pages / stance')
    import statistics as st
    for k, v in sorted(fam_rows.items(), key=lambda x: -len(x[1])):
        print(f"{k:24s} n={len(v):2d} w={st.median([x['words'] for x in v]):6.0f} h2={st.median([x['h2'] for x in v]):4.1f} tbl={sum(x['tables'] for x in v):3d} faq={sum(1 for x in v if x['faqs']>0):2d} ext={sum(1 for x in v if x['ext_links']>0):2d} stance={sum(x['stance'] for x in v):2d}")
    print('\nextref domains:', Counter(d for r in rows for d in r['ext_domains'].split('|') if d).most_common(20))
    print('desc out of range:', sum(1 for r in rows if r['dlen'] and (r['dlen'] < 140 or r['dlen'] > 155)))
    for r in rows:
        if r['dlen'] and (r['dlen'] < 140 or r['dlen'] > 155):
            print('  ', r['dlen'], r['path'], '|', r['desc'][:120])


if __name__ == '__main__':
    main()
