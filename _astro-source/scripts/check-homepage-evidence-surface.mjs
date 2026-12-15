import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sourcePath = path.join(root, 'src/pages/index.astro');
const builtPath = path.join(root, '..', 'index.html');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
function read(file) {
  assert(fs.existsSync(file), `Missing required file: ${path.relative(root, file)}`);
  return fs.readFileSync(file, 'utf8');
}

const source = read(sourcePath);
const built = read(builtPath);

assert(!source.includes('<!-- HERO -\n'), 'Homepage source has a damaged HERO comment that can hide page content.');

const requiredSourcePhrases = [
  'AI, finance, and the world ahead.',
  'Auditable AI workflows for finance risk.',
  'It studies how AI can help banks and crypto companies catch fraud, check risky wallets, and review money movement while keeping humans in charge.',
  'We test AI finance workflows, explain fraud and AML in plain language, and show what AI must not decide alone.',
  'See a Risky Wallet Example',
  'See What AI Can Help With',
  'Read Plain-Language Notes',
  '/wallet-risk',
  '/system-map',
  '/articles',
  '/apps',
  '/signals',
  '/fraud-alert-triage',
  '/proof/site-health',
  'agent-chess-showcase',
  'hero-mobile-route-strip',
  'Source-first workflow',
  'No wallet or trade power',
  'Human review required',
  'No autonomous compliance decisions',
  'Market Positioning Intelligence',
  'hero-os-panel',
];

for (const phrase of requiredSourcePhrases) {
  assert(source.includes(phrase), `Homepage source is missing required phrase: ${phrase}`);
}

const requiredBuiltPhrases = [
  'AI, finance, and the world ahead.',
  'Auditable AI workflows for finance risk.',
  'It studies how AI can help banks and crypto companies catch fraud, check risky wallets, and review money movement while keeping humans in charge.',
  'We test AI finance workflows, explain fraud and AML in plain language, and show what AI must not decide alone.',
  'See a Risky Wallet Example',
  'See What AI Can Help With',
  'Read Plain-Language Notes',
  'Operating view',
  'Signal becomes a record. A record becomes a decision.',
  'Wallet Risk Assessment',
  'AML Status',
  'Fraud Alert Workflow',
  'Agent Chess board',
  'Market Positioning Intelligence',
  'No wallet or trade power',
  'Human review required',
];

for (const phrase of requiredBuiltPhrases) {
  assert(built.includes(phrase), `Built homepage is missing required phrase: ${phrase}`);
}

// Check route links exist in built output, tolerant of trailing slashes and quote style
const requiredBuiltLinks = [
  'apps',
  'signals',
  '/wallet-risk',
  '/fraud-alert-triage',
  '/proof/site-health',
  '/risk-evidence-overview',
  '/risk-evidence-overview#agent-chess-showcase',
];

for (const link of requiredBuiltLinks) {
  const base = link.startsWith('/') ? link.slice(1) : link;
  // Build href= pattern with optional leading slash, optional trailing slash
  // Using search() which handles the matching without complex regex escaping
  const patterns = [
    'href="' + base + '"',
    "href='/", + base + "'/",
    'href="/', + base + '/',
    'href="', + base + '"',
    "href='/", + base + "'",
  ];
  let found = false;
  for (const p of patterns) {
    if (built.indexOf(p) !== -1) {
      found = true;
      break;
    }
  }
  // Fallback: simple substring check for any href containing the path
  if (!found) {
    const idx = built.indexOf(base);
    if (idx === -1) {
      assert(false, `Built homepage is missing route link: ${link}`);
    }
    // Check surrounding characters look like a URL
    const before = idx > 0 ? built[idx-1] : '';
    const afterIdx = idx + base.length;
    const after = afterIdx < built.length ? built[afterIdx] : '';
    if (before !== '/' && before !== '\"' && before !== "'") {
      assert(false, `Built homepage is missing route link: ${link}`);
    }
  }
}

assert(built.includes('class="hero-wrap"'), 'Built homepage is missing the hero body. The BaseLayout slot may be empty or commented out.');
assert(built.includes('Public reading room for a 90-second visit'), 'Built homepage is missing the disciplined Start Here section.');

const stylesheetRefs = Array.from(built.matchAll(/href="([^"]+\.css)"/g), (match) => match[1]);
assert(stylesheetRefs.length > 0, 'Built homepage must reference at least one stylesheet.');
for (const href of stylesheetRefs) {
  // Check both dist/ relative and project root absolute paths
  const candidates = [
    path.join(root, '..', href.slice(1)),
    path.join(root, 'dist', href.slice(1)),
  ];
  assert(candidates.some(p => fs.existsSync(p)), `Built homepage references missing stylesheet: ${href}`);
}

const combined = [source, built].join('\n').toLowerCase();
const banned = [
  'c:/users/',
  'c:\\users\\',
  '/users/himan/',
  '100.86.',
  '100.124.',
  'private prompt',
  'system prompt',
  'seed phrase',
  'api key',
  'token=',
  'secret=',
  'may_execute: true',
  'autonomous profit',
  'guaranteed return',
  'live execution enabled',
  'wallet authority: true',
  'trade authority: true',
];

for (const phrase of banned) {
  assert(!combined.includes(phrase), `Homepage evidence surface contains banned phrase: ${phrase}`);
}

console.log('Homepage evidence surface checks passed.');
