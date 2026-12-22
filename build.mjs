// Składa stronę z src/ do dist/. Dane wydawcy przychodzą ze zmiennych środowiskowych (README), bo repo jest publiczne.

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { home } from './src/home.mjs';
import { legal } from './src/legal.mjs';

const OUT = 'dist';
const EFFECTIVE = '2026-12-22';
const LEGAL_PAGES = ['privacy', 'terms', 'delete-account', 'contact'];

const ui = {
  en: { prefix: '', other: 'pl', switchTo: 'Polski', nav: 'Legal information', notFound: ['Page not found', 'This page does not exist.', 'Go to the home page'] },
  pl: { prefix: '/pl', other: 'en', switchTo: 'English', nav: 'Informacje prawne' },
};

const escape = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function required(name) {
  const value = process.env[name]?.trim();
  if (value) return escape(value);
  // Na Vercelu brak danych wydawcy ma zatrzymać wdrożenie, a nie opublikować politykę z luką.
  if (process.env.VERCEL) throw new Error(`Brak zmiennej ${name}`);
  return `[${name}]`;
}

const email = required('LEGAL_CONTACT_EMAIL');
const publisher = {
  name: required('LEGAL_CONTROLLER_NAME'),
  address: required('LEGAL_CONTROLLER_ADDRESS'),
  email: `<a href="mailto:${email}">${email}</a>`,
  date: EFFECTIVE,
};
const origin = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'localhost'}`;

const href = (lang, page) => `${ui[lang].prefix}${page ? `/${page}` : ''}` || '/';

function layout(lang, page, { title, description, body, script = false, index = true }) {
  const t = ui[lang];
  const links = LEGAL_PAGES.map((p) => {
    const current = p === page ? ' aria-current="page"' : '';
    return `<a href="${href(lang, p)}"${current}>${legal[lang][p].title}</a>`;
  }).join('\n');
  const meta = index
    ? `<link rel="canonical" href="${origin}${href(lang, page)}">
<link rel="alternate" hreflang="en" href="${origin}${href('en', page)}">
<link rel="alternate" hreflang="pl" href="${origin}${href('pl', page)}">
<meta property="og:title" content="${title}">
<meta property="og:type" content="website">
<meta property="og:url" content="${origin}${href(lang, page)}">`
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
${script ? '<script src="/tap.js" defer></script>' : ''}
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
  write(lang === 'en' ? 'index.html' : 'pl.html', layout(lang, '', { ...home(lang), script: true }));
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

// Stały identyfikator certyfikacji Google w app-ads.txt: f08c47fec0942fa0.
const admob = process.env.ADMOB_PUBLISHER_ID?.trim();
if (admob) {
  if (!/^pub-\d{16}$/.test(admob)) throw new Error('ADMOB_PUBLISHER_ID ma mieć postać pub- i 16 cyfr');
  write('app-ads.txt', `google.com, ${admob}, DIRECT, f08c47fec0942fa0\n`);
}
