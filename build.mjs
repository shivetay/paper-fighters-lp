// Składa stronę z src/ do dist/. Dane wydawcy przychodzą ze zmiennych środowiskowych (README), bo repo jest publiczne.

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { challenge } from './src/challenge.mjs';
import { home } from './src/home.mjs';
import { legal } from './src/legal.mjs';

const OUT = 'dist';
const ORIGIN = 'https://paperfighters.com';
const EFFECTIVE = '2026-12-28';
const LEGAL_PAGES = ['privacy', 'terms', 'delete-account', 'contact'];

const ui = {
  en: { prefix: '', other: 'pl', switchTo: 'Polski', nav: 'Legal information', notFound: ['Page not found', 'This page does not exist.', 'Go to the home page'] },
  pl: { prefix: '/pl', other: 'en', switchTo: 'English', nav: 'Informacje prawne' },
};

const escape = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function required(name) {
  const value = process.env[name]?.trim();
  // Brak danych wydawcy ma zatrzymać wdrożenie, a nie opublikować politykę z luką.
  if (!value) throw new Error(`Brak zmiennej ${name}`);
  return escape(value);
}

const email = required('LEGAL_CONTACT_EMAIL');
const publisher = {
  name: required('LEGAL_CONTROLLER_NAME'),
  address: required('LEGAL_CONTROLLER_ADDRESS'),
  email: `<a href="mailto:${email}">${email}</a>`,
  date: EFFECTIVE,
};

const href = (lang, page) => `${ui[lang].prefix}${page ? `/${page}` : ''}` || '/';

function layout(lang, page, { title, description, body, script = '', index = true }) {
  const t = ui[lang];
  const links = LEGAL_PAGES.map((p) => {
    const current = p === page ? ' aria-current="page"' : '';
    return `<a href="${href(lang, p)}"${current}>${legal[lang][p].title}</a>`;
  }).join('\n');
  const meta = index
    ? `<link rel="canonical" href="${ORIGIN}${href(lang, page)}">
<link rel="alternate" hreflang="en" href="${ORIGIN}${href('en', page)}">
<link rel="alternate" hreflang="pl" href="${ORIGIN}${href('pl', page)}">
<meta property="og:title" content="${title}">
<meta property="og:type" content="website">
<meta property="og:url" content="${ORIGIN}${href(lang, page)}">`
    : '<meta name="robots" content="noindex">';
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${description ? `<meta name="description" content="${description}">` : ''}
${meta}
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css">
${script ? `<script src="/${script}" defer></script>` : ''}
</head>
<body>
<header>
<a class="logo" href="${href(lang, '')}">Paper Square Fighters</a>
${index ? `<a class="lang" href="${href(t.other, page)}" lang="${t.other}" hreflang="${t.other}">${t.switchTo}</a>` : ''}
</header>
<main>${body}</main>
<footer>
<nav aria-label="${t.nav}">
${links}
</nav>
<p>${publisher.name}</p>
</footer>
</body>
</html>
`;
}

function write(file, content) {
  const path = join(OUT, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

rmSync(OUT, { recursive: true, force: true });
cpSync('src/static', OUT, { recursive: true });

for (const lang of ['en', 'pl']) {
  write(lang === 'en' ? 'index.html' : 'pl.html', layout(lang, '', { ...home(lang), script: 'tap.js' }));
  for (const page of LEGAL_PAGES) {
    const { title, body } = legal[lang][page];
    write(`${ui[lang].prefix}/${page}.html`, layout(lang, page, {
      title: `${title} · Paper Square Fighters`,
      body: `<article><h1>${title}</h1>${body(publisher)}</article>`,
    }));
  }
}

const [title, text, back] = ui.en.notFound;
write('404.html', layout('en', '', {
  title, index: false, body: `<article><h1>${title}</h1><p>${text} <a href="/">${back}</a>.</p></article>`,
}));

// Adresy /c/<kod> kieruje tu Caddy (deploy/caddy/Caddyfile w repo gry).
write('c.html', layout('en', '', { ...challenge, script: 'challenge.js', index: false }));

// Stały identyfikator certyfikacji Google w app-ads.txt: f08c47fec0942fa0.
const admob = process.env.ADMOB_PUBLISHER_ID?.trim();
if (admob) {
  if (!/^pub-\d{16}$/.test(admob)) throw new Error('ADMOB_PUBLISHER_ID ma mieć postać pub- i 16 cyfr');
  write('app-ads.txt', `google.com, ${admob}, DIRECT, f08c47fec0942fa0\n`);
}

// Android otwiera linki /c/ od razu w grze tylko wtedy, gdy zna odcisk klucza, którym Google Play podpisał aplikację.
const certs = process.env.ANDROID_CERT_SHA256?.split(',').map((c) => c.trim().toUpperCase()).filter(Boolean) ?? [];
if (certs.length) {
  if (!certs.every((c) => /^[0-9A-F]{2}(:[0-9A-F]{2}){31}$/.test(c))) {
    throw new Error('ANDROID_CERT_SHA256 ma zawierać odciski SHA-256 (32 bajty po dwukropku), rozdzielone przecinkami');
  }
  write('.well-known/assetlinks.json', `${JSON.stringify([{
    relation: ['delegate_permission/common.handle_all_urls'],
    target: {
      namespace: 'android_app',
      package_name: 'com.papersquare.paper_square_fighters',
      sha256_cert_fingerprints: certs,
    },
  }], null, 2)}\n`);
} else {
  console.warn('Brak ANDROID_CERT_SHA256: bez assetlinks.json linki /c/ nie otworzą się od razu w grze');
}
