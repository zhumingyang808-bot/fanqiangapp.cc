import fs from 'node:fs';
import path from 'node:path';

const contentRoot = path.resolve('src/content');
const collections = ['topics', 'dedicated', 'knowledge', 'guides', 'comparisons', 'troubleshooting', 'migrations'];

function stripMarkdown(md) {
  const withoutFm = md.replace(/^---[\s\S]*?---/, '');
  return withoutFm
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_\-|]/g, '');
}

function countChinese(text) {
  return (text.match(/[\u4e00-\u9fff]/g) || []).length;
}

function getNgrams(text, n = 10) {
  const clean = text.replace(/[^\u4e00-\u9fff]/g, '');
  const set = new Set();
  for (let i = 0; i <= clean.length - n; i++) {
    set.add(clean.slice(i, i + n));
  }
  return set;
}

const records = [];
for (const col of collections) {
  const dir = path.join(contentRoot, col);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
    const raw = fs.readFileSync(path.join(dir, f), 'utf8');
    const body = stripMarkdown(raw);
    const chars = countChinese(body);
    records.push({
      collection: col,
      slug: f.replace(/\.md$/, ''),
      chineseChars: chars,
      ngrams: getNgrams(body, 10),
    });
  }
}

let maxSim = 0;
let maxPair = '';
let pairsChecked = 0;
const highSimPairs = [];

for (let i = 0; i < records.length; i++) {
  for (let j = i + 1; j < records.length; j++) {
    pairsChecked++;
    const a = records[i].ngrams;
    const b = records[j].ngrams;
    let inter = 0;
    for (const g of a) if (b.has(g)) inter++;
    const union = a.size + b.size - inter;
    const sim = union > 0 ? inter / union : 0;
    if (sim > maxSim) {
      maxSim = sim;
      maxPair = `${records[i].collection}/${records[i].slug} <-> ${records[j].collection}/${records[j].slug}`;
    }
    if (sim > 0.08) {
      highSimPairs.push({
        pair: `${records[i].collection}/${records[i].slug} <-> ${records[j].collection}/${records[j].slug}`,
        jaccard: Number((sim * 100).toFixed(2)),
      });
    }
  }
}

const counts = records.map((r) => r.chineseChars).sort((a, b) => a - b);
const totalChars = counts.reduce((a, b) => a + b, 0);
const summary = {
  totalArticles: records.length,
  totalChineseChars: totalChars,
  minChars: counts[0] || 0,
  medianChars: counts[Math.floor(counts.length / 2)] || 0,
  avgChars: records.length ? Math.round(totalChars / records.length) : 0,
  maxChars: counts[counts.length - 1] || 0,
  below1200: records.filter((r) => r.chineseChars < 1200).map((r) => `${r.collection}/${r.slug} (${r.chineseChars})`),
  pairsChecked,
  maxJaccardPercent: Number((maxSim * 100).toFixed(2)),
  maxPair,
  above8PercentCount: highSimPairs.length,
  highSimPairs: highSimPairs.slice(0, 15),
  perArticle: records.map(({ ngrams, ...rest }) => rest),
};

fs.mkdirSync(path.resolve('reports'), { recursive: true });
fs.writeFileSync(path.resolve('reports/content-audit.json'), JSON.stringify(summary, null, 2));
const { perArticle, ...brief } = summary;
console.log(JSON.stringify(brief, null, 2));
