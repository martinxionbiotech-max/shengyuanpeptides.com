// Generate dist/llms.txt from the built sitemap + page metadata (replaces the
// stale hand-written public/llms.txt). Coverage is asserted: every sitemap URL
// must appear in the output.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const SITE = 'https://shengyuanpeptides.com';
const DIST = 'dist';

function readSitemapUrls() {
  const xml = readFileSync(path.join(DIST, 'sitemap-0.xml'), 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

function metaOf(url) {
  const p = url.replace(SITE, '') || '/';
  const f = path.join(DIST, p, 'index.html');
  const html = readFileSync(f, 'utf8');
  const t = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const d = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)
    || html.match(/<meta[^>]+content="([^"]*)"[^>]+name="description"/i);
  const dec = (s) => (s || '').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  return { title: dec(t?.[1]), desc: dec(d?.[1]) };
}

function frontmatter(file) {
  const raw = readFileSync(file, 'utf8');
  const fm = raw.match(/^---\n([\s\S]*?)\n---/);
  const out = {};
  if (fm) {
    for (const line of fm[1].split('\n')) {
      const m = line.match(/^(\w+):\s*(.+)$/);
      if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  }
  return out;
}

const urls = readSitemapUrls();
const byPath = new Map(urls.map((u) => [new URL(u).pathname, u]));
const meta = new Map(urls.map((u) => [u, metaOf(u)]));

const keyOrder = ['/', '/products/', '/custom-peptide-synthesis/', '/oem/', '/coa/', '/quality/', '/about/', '/faq/', '/contact/'];
const hubPaths = ['/gh-axis-peptides/', '/healing-and-recovery/'];
const kbFiles = readdirSync('src/content/kb').filter((f) => f.endsWith('.md'));

const used = new Set();
const line = (u, extra) => {
  used.add(u);
  const m = meta.get(u);
  return `- [${m.title.replace(/\s*\|\s*Shengyuan Peptide$/, '').replace(/\s*\|\s*Shandong Shengyuan Peptide.*$/, '')}](${u})${extra ?? (m.desc ? `: ${m.desc}` : '')}`;
};

const out = [];
out.push('# Shandong Shengyuan Peptide Technology Co., Ltd.');
out.push('');
out.push('> Research-grade custom peptide synthesis, OEM private label manufacturing, and batch-verified quality — from Shandong, China. All products are laboratory research materials only; no dosing, therapeutic or diagnostic information is provided.');
out.push('');
out.push(`Site: ${SITE} — ${urls.length} indexable pages. Every page also has a Markdown copy at <page-url>index.md and is served as text/markdown when a client sends "Accept: text/markdown".`);
out.push('');
out.push('## Key Pages');
out.push('');
for (const p of keyOrder) {
  if (byPath.has(p)) out.push(line(byPath.get(p)));
}
out.push('');
out.push('## Research Categories');
out.push('');
for (const p of hubPaths) if (byPath.has(p)) out.push(line(byPath.get(p)));
out.push('');
out.push('## Products');
out.push('');
const products = JSON.parse(readFileSync('src/data/products.json', 'utf8'));
for (const p of products) {
  const u = `${SITE}/products/${p.slug}/`;
  if (!byPath.has(`/products/${p.slug}/`)) continue;
  used.add(u);
  out.push(`- [${p.name}${p.cas && p.cas !== 'N/A' ? ` (CAS ${p.cas})` : ''}](${u}) — ${p.category}; ${p.summary}`);
}
out.push('');
out.push(`## Knowledge Base (${kbFiles.length} guides)`);
out.push('');
const kb = kbFiles.map((f) => ({ slug: f.replace(/\.md$/, ''), ...frontmatter(path.join('src/content/kb', f)) }));
kb.sort((a, b) => (a.pubDate < b.pubDate ? 1 : -1));
for (const k of kb) {
  const u = `${SITE}/knowledge-base/${k.slug}/`;
  if (!byPath.has(`/knowledge-base/${k.slug}/`)) continue;
  used.add(u);
  out.push(`- [${k.title}](${u})${k.description ? `: ${k.description}` : ''}`);
}
out.push('');
out.push('## Policies & Trust');
out.push('');
for (const u of urls) {
  if (used.has(u)) continue;
  out.push(line(u));
}
const missing = urls.filter((u) => !used.has(u));
out.push('');
if (missing.length) {
  console.error(`[llms] coverage gap: ${missing.length} sitemap URLs missing\n` + missing.join('\n'));
  process.exit(1);
}
writeFileSync(path.join(DIST, 'llms.txt'), out.join('\n') + '\n', 'utf8');
console.log(`[llms] wrote dist/llms.txt: ${urls.length} sitemap URLs covered (${used.size} listed)`);
