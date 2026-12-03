// Builds the 3 December 2026 world-news front page as pure SVG, then rsvg-convert rasterises it.
// Everything is drawn here (no borrowed art): a tanker blast in Hormuz, Europe's nuclear pact,
// Russia's Black Sea strikes, and Nvidia's Senate testimony, under a huge 3 DECEMBER 2026 date.
import { writeFileSync } from 'node:fs';

const F = 'Liberation Sans, Arial, sans-serif';
const INK = '#f4f7ff';
const MUTED = '#aab5d6';
const CARD = '#121a30';
const LINE = '#26335a';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function pill(x, y, text, color, w) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="${color}" opacity="0.16"/>
    <rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="none" stroke="${color}" stroke-opacity="0.55"/>
    <text x="${x + w / 2}" y="${y + 19}" text-anchor="middle" font-family="${F}" font-size="14" font-weight="700" letter-spacing="1.4" fill="${color}">${esc(text)}</text>
  </g>`;
}

function headline(x, y, lines, size = 34) {
  return lines.map((t, i) =>
    `<text x="${x}" y="${y + i * (size + 5)}" font-family="${F}" font-size="${size}" font-weight="800" fill="${INK}" letter-spacing="-0.4">${esc(t)}</text>`
  ).join('');
}

function detail(x, y, lines, size = 21, color = MUTED) {
  return lines.map((t, i) =>
    `<text x="${x}" y="${y + i * (size + 6)}" font-family="${F}" font-size="${size}" fill="${color}">${esc(t)}</text>`
  ).join('');
}

// ---------------------------------------------------------------- illustrations (all 104x104 local)

const tanker = `<g transform="translate(24,64)">
  <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
  <path d="M0 74 Q 26 66 52 74 T 104 74 V104 H0 Z" fill="#12365c"/>
  <path d="M0 82 Q 26 74 52 82 T 104 82 V104 H0 Z" fill="#0e2a49"/>
  <!-- hull -->
  <path d="M12 64 H92 L84 78 H20 Z" fill="#33456b"/>
  <rect x="20" y="55" width="58" height="9" fill="#41557f"/>
  <rect x="58" y="45" width="18" height="12" fill="#5a6f9a"/>
  <rect x="24" y="49" width="7" height="6" fill="#e8b04b"/>
  <rect x="33" y="49" width="7" height="6" fill="#d96b4b"/>
  <rect x="42" y="49" width="7" height="6" fill="#6fb1d9"/>
  <!-- explosion -->
  <g>
    <circle cx="78" cy="30" r="17" fill="#ff7a2f" opacity="0.35"/>
    <path d="M78 8 L84 22 L98 20 L88 31 L98 43 L84 41 L78 55 L72 41 L58 43 L68 31 L58 20 L72 22 Z" fill="#ffb43a"/>
    <path d="M78 15 L82 25 L92 24 L85 32 L92 39 L82 38 L78 47 L74 38 L64 39 L71 32 L64 24 L74 25 Z" fill="#ffe08a"/>
  </g>
  <!-- mine -->
  <g>
    <circle cx="18" cy="86" r="6" fill="#1a2233"/>
    <g stroke="#1a2233" stroke-width="3">
      <line x1="18" y1="76" x2="18" y2="96"/><line x1="8" y1="86" x2="28" y2="86"/>
      <line x1="11" y1="79" x2="25" y2="93"/><line x1="25" y1="79" x2="11" y2="93"/>
    </g>
    <circle cx="18" cy="86" r="2.4" fill="#ff4d5e"/>
  </g>
  <text x="52" y="100" text-anchor="middle" font-family="${F}" font-size="9" letter-spacing="1.2" fill="#6f86b5">STRAIT OF HORMUZ</text>
</g>`;

const euro = `<g transform="translate(24,64)">
  <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
  <circle cx="52" cy="46" r="34" fill="#12305e"/>
  <circle cx="52" cy="46" r="34" fill="none" stroke="#4d8dff" stroke-opacity="0.35"/>
  <g stroke="#9cc2ff" stroke-width="2.5" fill="none">
    <ellipse cx="52" cy="46" rx="30" ry="12"/>
    <ellipse cx="52" cy="46" rx="30" ry="12" transform="rotate(60 52 46)"/>
    <ellipse cx="52" cy="46" rx="30" ry="12" transform="rotate(120 52 46)"/>
  </g>
  <circle cx="52" cy="46" r="6" fill="#eaf2ff"/>
  <!-- flags -->
  <g transform="translate(18,74)">
    <rect x="0" y="0" width="30" height="20" rx="3" fill="#c8102e"/>
    <rect x="9" y="0" width="5" height="20" fill="#fff"/>
    <rect x="0" y="7.5" width="30" height="5" fill="#fff"/>
  </g>
  <g transform="translate(56,74)">
    <rect x="0" y="0" width="10" height="20" fill="#0055a4"/>
    <rect x="10" y="0" width="10" height="20" fill="#fff"/>
    <rect x="20" y="0" width="10" height="20" fill="#ef4135"/>
  </g>
  <text x="52" y="99" text-anchor="middle" font-family="${F}" font-size="9" letter-spacing="1.2" fill="#6f86b5">DENMARK - FRANCE</text>
</g>`;

const blacksea = `<g transform="translate(24,64)">
  <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
  <path d="M0 76 Q 26 68 52 76 T 104 76 V104 H0 Z" fill="#12365c"/>
  <path d="M0 84 Q 26 76 52 84 T 104 84 V104 H0 Z" fill="#0e2a49"/>
  <!-- cargo ship -->
  <path d="M16 66 H88 L80 80 H24 Z" fill="#33456b"/>
  <rect x="26" y="58" width="52" height="8" fill="#41557f"/>
  <rect x="64" y="48" width="14" height="10" fill="#5a6f9a"/>
  <rect x="30" y="52" width="8" height="6" fill="#e8b04b"/>
  <rect x="40" y="52" width="8" height="6" fill="#6fb1d9"/>
  <!-- missile -->
  <g transform="rotate(35 82 22)">
    <rect x="70" y="19" width="26" height="6" rx="3" fill="#d7dfef"/>
    <path d="M70 19 L62 22 L70 25 Z" fill="#ff7a2f"/>
    <path d="M62 22 L54 22 L62 20 Z" fill="#ffd166"/>
  </g>
  <!-- strike burst -->
  <g>
    <circle cx="52" cy="55" r="13" fill="#ff7a2f" opacity="0.35"/>
    <path d="M52 38 L56 49 L68 48 L59 56 L66 67 L55 62 L52 74 L49 62 L38 67 L45 56 L36 48 L48 49 Z" fill="#ffb43a"/>
  </g>
  <g stroke="#ffd166" stroke-opacity="0.4" fill="none" stroke-width="2">
    <path d="M70 70 Q 92 54 96 30"/><path d="M60 74 Q 84 66 96 48"/>
  </g>
  <text x="52" y="100" text-anchor="middle" font-family="${F}" font-size="9" letter-spacing="1.2" fill="#6f86b5">BLACK SEA - KHARKIV</text>
</g>`;

const nvidia = `<g transform="translate(24,64)">
  <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
  <!-- chip -->
  <rect x="26" y="24" width="52" height="52" rx="9" fill="#12301f" stroke="#7bd88f" stroke-width="2"/>
  <rect x="36" y="34" width="32" height="32" rx="5" fill="#0d2417" stroke="#7bd88f" stroke-opacity="0.45"/>
  <text x="52" y="55" text-anchor="middle" font-family="${F}" font-size="17" font-weight="800" fill="#9ef0b2">AI</text>
  <g stroke="#7bd88f" stroke-width="2.4">
    ${[34, 44, 54, 64, 74].map((v) => `<line x1="${v}" y1="16" x2="${v}" y2="24"/><line x1="${v}" y1="76" x2="${v}" y2="84"/><line x1="18" y1="${v}" x2="26" y2="${v}"/><line x1="78" y1="${v}" x2="86" y2="${v}"/>`).join('')}
  </g>
  <!-- gavel -->
  <g transform="translate(72,70) rotate(-35)">
    <rect x="0" y="0" width="26" height="10" rx="2" fill="#e7b15a"/>
    <rect x="9" y="10" width="7" height="18" rx="2" fill="#c98f3f"/>
  </g>
  <text x="52" y="99" text-anchor="middle" font-family="${F}" font-size="9" letter-spacing="1.6" fill="#6f86b5">NVDA - US SENATE</text>
</g>`;

// ---------------------------------------------------------------- cards

function card({ x, y, color, region, regionW, art, head, body, source }) {
  const w = 454, h = 336;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${CARD}" stroke="${LINE}"/>
    <clipPath id="c${x}${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20"/></clipPath>
    <g clip-path="url(#c${x}${y})"><rect x="${x}" y="${y}" width="7" height="${h}" fill="${color}"/></g>
    ${pill(x + 24, y + 22, region, color, regionW)}
    <g transform="translate(${x},${y})">${art}</g>
    ${headline(x + 146, y + 104, head)}
    ${detail(x + 24, y + 224, body)}
    <text x="${x + 24}" y="${y + 316}" font-family="${F}" font-size="13" font-weight="700" letter-spacing="2.2" fill="#62709a">${esc(source)}</text>
  </g>`;
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#080d1a"/>
      <stop offset="0.55" stop-color="#0d1428"/>
      <stop offset="1" stop-color="#111a33"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.12" r="0.5">
      <stop offset="0" stop-color="#2a4a8a" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#2a4a8a" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1.1" fill="#33477a" opacity="0.35"/>
    </pattern>
  </defs>

  <rect width="1024" height="1024" fill="url(#bg)"/>
  <rect width="1024" height="1024" fill="url(#glow)"/>
  <rect width="1024" height="1024" fill="url(#dots)" opacity="0.5"/>

  <!-- globe -->
  <g opacity="0.5">
    <circle cx="892" cy="116" r="150" fill="#0c1730" stroke="#2a3d68" stroke-width="1.5"/>
    <ellipse cx="892" cy="116" rx="150" ry="52" fill="none" stroke="#2a3d68" stroke-width="1.2"/>
    <ellipse cx="892" cy="116" rx="150" ry="104" fill="none" stroke="#24365e" stroke-width="1.2"/>
    <ellipse cx="892" cy="116" rx="52" ry="150" fill="none" stroke="#2a3d68" stroke-width="1.2"/>
    <ellipse cx="892" cy="116" rx="104" ry="150" fill="none" stroke="#24365e" stroke-width="1.2"/>
    <circle cx="892" cy="116" r="150" fill="none" stroke="#3b5a9a" stroke-width="1.5"/>
    <circle cx="848" cy="92" r="4" fill="#ff4d5e"/>
    <circle cx="890" cy="140" r="3.4" fill="#ffd166"/>
    <circle cx="928" cy="88" r="3.4" fill="#7bd88f"/>
    <circle cx="902" cy="66" r="3.4" fill="#4d8dff"/>
  </g>

  <!-- masthead -->
  <rect x="52" y="50" width="10" height="34" rx="3" fill="#ff4d5e"/>
  <text x="76" y="77" font-family="${F}" font-size="22" font-weight="800" letter-spacing="7" fill="#ff6b78">WORLD NEWS</text>
  <text x="972" y="76" text-anchor="end" font-family="${F}" font-size="15" font-weight="700" letter-spacing="3.5" fill="#6f7ca3">THURSDAY - DAILY EDITION</text>

  <text x="48" y="162" font-family="${F}" font-size="82" font-weight="800" letter-spacing="-2" fill="#ffffff">3 DECEMBER 2026</text>
  <text x="52" y="200" font-family="${F}" font-size="24" fill="#9aa6c9">The stories that shaped the day, in one front page.</text>
  <line x1="52" y1="228" x2="972" y2="228" stroke="#223055" stroke-width="2"/>

  ${card({ x: 48, y: 248, color: '#ff4d5e', region: 'MIDDLE EAST', regionW: 132, art: tanker, head: ['TANKER BLAST', 'IN HORMUZ'], body: ['Oil tanker hits a sea mine', 'leaving the Strait of Hormuz,', 'and catches fire.'], source: 'REUTERS' })}
  ${card({ x: 522, y: 248, color: '#4d8dff', region: 'EUROPE', regionW: 92, art: euro, head: ["EUROPE'S", 'NUCLEAR PACT'], body: ['Denmark and France sign', 'a nuclear deterrence pact.'], source: 'REUTERS - JUSTSECURITY' })}
  ${card({ x: 48, y: 604, color: '#ffd166', region: 'UKRAINE', regionW: 104, art: blacksea, head: ['BLACK SEA', 'STRIKES'], body: ['Russia hits Ukraine-bound', 'cargo ships; a strike in', 'Kharkiv injures nine.'], source: 'REUTERS' })}
  ${card({ x: 522, y: 604, color: '#7bd88f', region: 'US & TECH', regionW: 112, art: nvidia, head: ['NVIDIA', 'SCRUTINY'], body: ['CEO Jensen Huang faces', 'the Senate as China curbs', 'loom.'], source: 'REUTERS - AP' })}

  <!-- also on the day -->
  <rect x="48" y="958" width="928" height="1.5" fill="#223055"/>
  <text x="48" y="988" font-family="${F}" font-size="19" font-weight="800" fill="#c9d3ee" letter-spacing="1.2">ALSO ON 3 DEC</text>
  <text x="222" y="988" font-family="${F}" font-size="19" fill="#93a0c6">Nidal Hasan is executed at Fort Hood, the first US military execution since 1961.</text>
  <text x="976" y="1012" text-anchor="end" font-family="${F}" font-size="13" font-weight="700" letter-spacing="2.6" fill="#55628a">MAKE.FUN - DAILY WORLD NEWS</text>
</svg>`;

writeFileSync(new URL('./entry.svg', import.meta.url), svg);
console.log('wrote entry.svg', svg.length, 'bytes');
