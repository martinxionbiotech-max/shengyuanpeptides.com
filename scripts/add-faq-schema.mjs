// Add FAQPage JSON-LD to pages that already show a "Frequently Asked Questions"
// section in HTML but do not ship FAQPage schema. Runs after astro build.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const DIST = 'dist';

function* htmlFiles(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) yield* htmlFiles(path.join(dir, e.name));
    else if (e.name.endsWith('.html')) yield path.join(dir, e.name);
  }
}

const decode = (s) =>
  s.replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#39;|&rsquo;|’/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function extractFaq(html) {
  const i = html.search(/<h2[^>]*>\s*Frequently Asked Questions\s*<\/h2>/i);
  if (i < 0) return null;
  const rest = html.slice(i);
  const h2end = rest.indexOf('</h2>') + 5;
  const after = rest.slice(h2end);
  const next = after.search(/<h2\b/i);
  const block = next >= 0 ? after.slice(0, next) : after;
  // Style A: <h3>question</h3><p>answer</p>
  const parts = block.split(/<h3[^>]*>/i).slice(1);
  const h3Pairs = [];
  for (const part of parts) {
    const [qRaw, ...aRest] = part.split('</h3>');
    const q = decode(qRaw);
    const a = decode(aRest.join('</h3>'));
    if (q.length > 8 && a.length > 30) h3Pairs.push([q, a]);
  }
  // Style B: <p><strong>question?</strong> answer...</p>
  const strongPairs = [];
  const re2 = /<p[^>]*>\s*<strong[^>]*>([\s\S]*?)<\/strong>/gi;
  let mm;
  while ((mm = re2.exec(block))) {
    const qRaw = decode(mm[1]);
    if (!/[?？]$/.test(qRaw)) continue;
    const rest = block.slice(mm.index + mm[0].length);
    const pEnd = rest.indexOf('</p>');
    let a = decode(pEnd >= 0 ? rest.slice(0, pEnd) : rest);
    if (a.length < 30) {
      // answer is in the next <p> block
      const rest2 = (pEnd >= 0 ? rest.slice(pEnd + 4) : '').trimStart();
      if (rest2.startsWith('<p')) {
        const e2 = rest2.indexOf('</p>');
        a = decode(rest2.slice(rest2.indexOf('>') + 1, e2 >= 0 ? e2 : undefined));
      }
    }
    if (qRaw.length > 8 && a.length > 30) strongPairs.push([qRaw, a]);
  }
  const pairs = strongPairs.length > h3Pairs.length ? strongPairs : h3Pairs;
  return pairs.length ? pairs : null;
}

let added = 0;
const report = [];
for (const file of htmlFiles(DIST)) {
  const html = readFileSync(file, 'utf8');
  if (html.includes('FAQPage')) continue;
  const pairs = extractFaq(html);
  if (!pairs) continue;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pairs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
  const tag = `<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
  const out = html.replace('</head>', `${tag}</head>`);
  if (out === html) continue;
  writeFileSync(file, out, 'utf8');
  added += 1;
  report.push(`${file.replace(/^dist/, '').replace(/index\.html$/, '')} (${pairs.length} Q)`);
}
console.log(`[faq-schema] added FAQPage to ${added} pages`);
for (const r of report) console.log('  ' + r);
