import fs from 'fs';
import path from 'path';

const FILES = [
  'src/data/servicesData.ts',
  'src/components/Hero.tsx',
  'src/components/HowItWorks.tsx',
  'src/components/HomeDepth.tsx',
  'src/components/FAQSection.tsx',
  'src/components/ServicesListSection.tsx',
  'src/components/ProjectsSection.tsx',
  'src/components/About.tsx',
  'src/components/ContactSection.tsx',
  'src/components/ConversionCta.tsx',
  'src/pages/ChennaiHubPage.tsx',
  'public/llms.txt',
  'public/llms-full.txt'
];

const BANNED_RE = /\b(delve|tapestry|game-changer|seamless(?:ly)?|frictionless|effortless(?:ly)?|elevate|unlock|pivotal|bespoke|holistic|robust|cutting-edge|high-agency|end-to-end|tailored|bottleneck(?:s)?|it['’]s worth noting|at its core|in today['’]s fast-paced)\b/gi;
const CONTRAST_RE = /\b(not just\b|instead of\b|rather than\b)/gi;
const PLACEHOLDER_RE = /\[(?:TODO|INSERT|TBD|PLACEHOLDER|MORE INFO|CITATION)[^\]]*\]/gi;

// Extract human-facing prose loosely so code symbols don't trigger false positives.
function extractProse(file, raw) {
  if (file.endsWith('.txt') || file.endsWith('.md')) return raw;
  const cleaned = raw
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\/\/.*$/gm, ' ')
    .replace(/^import\s+.*$/gm, ' ')
    .replace(/className=(?:"[^"]*"|\{`[\s\S]*?`\})/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ');
  if (file.endsWith('.ts')) {
    const chunks = [];
    for (const m of cleaned.matchAll(/'((?:\\.|[^'\\])*)'/g)) {
      if (m[1].includes(' ')) chunks.push(m[1]);
    }
    return chunks.join(' ');
  }
  const chunks = [];
  for (const m of cleaned.matchAll(/>([^<{]+)</g)) {
    const s = m[1].trim();
    if (s.length > 1) chunks.push(s);
  }
  for (const m of cleaned.matchAll(/(?:title|text|eyebrow|placeholder|label|a|q|t|d|dimension|inHouse|oneOffAgency|aiWing|description|subtitle)\s*[:=]\s*'((?:\\.|[^'\\])*)'/g)) {
    chunks.push(m[1]);
  }
  for (const m of cleaned.matchAll(/(?:title|text|eyebrow|placeholder|label|a|q|t|d|description|subtitle)\s*[:=]\s*"((?:\\.|[^"\\])*)"/g)) {
    chunks.push(m[1]);
  }
  return chunks.join(' ');
}

let issues = 0;
console.log(`${'FILE'.padEnd(40)} ${'WORDS'.padStart(6)} ${'EM'.padStart(4)} ${'EM/500'.padStart(7)} ${'BAN'.padStart(4)} ${'CTR'.padStart(4)} ${'BRK'.padStart(4)}`);
console.log('-'.repeat(76));

for (const rel of FILES) {
  const full = path.resolve(rel);
  if (!fs.existsSync(full)) continue;
  const prose = extractProse(rel, fs.readFileSync(full, 'utf8'));
  const words = (prose.match(/[A-Za-z0-9']+/g) || []).length;
  const em = (prose.match(/—/g) || []).length;
  const emPer500 = words ? (em / words) * 500 : 0;
  const banned = prose.match(BANNED_RE) || [];
  const contrasts = prose.match(CONTRAST_RE) || [];
  const placeholders = prose.match(PLACEHOLDER_RE) || [];
  const bad = emPer500 > 1.2 || banned.length > 0 || contrasts.length > 0 || placeholders.length > 0;
  if (bad) issues++;
  console.log(
    `${rel.padEnd(40)} ${String(words).padStart(6)} ${String(em).padStart(4)} ${emPer500.toFixed(1).padStart(7)} ${String(banned.length).padStart(4)} ${String(contrasts.length).padStart(4)} ${String(placeholders.length).padStart(4)}${bad ? '  !' : ''}`
  );
  if (banned.length) console.log(`  banned: ${[...new Set(banned.map((x) => x.toLowerCase()))].join(', ')}`);
  if (contrasts.length) console.log(`  contrasts: ${[...new Set(contrasts.map((x) => x.toLowerCase()))].join(', ')}`);
  if (placeholders.length) console.log(`  placeholders: ${placeholders.join(', ')}`);
}

if (issues > 0) {
  console.log(`\n[check-copy] ${issues} file(s) need tightening.`);
  process.exitCode = 1;
} else {
  console.log('\n[check-copy] Clean! All checked prose passes.');
}
