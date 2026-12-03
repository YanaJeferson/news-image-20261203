// The 3 December 2026 front page: 32 dated stories across 11+ regions, a day timeline,
// nine drawn lead stories and an "also on the day" rail. Pure SVG -> PNG, no borrowed art.
import { writeFileSync } from 'node:fs';

const F = 'Liberation Sans, Arial, sans-serif';
const INK = '#f4f7ff';
const MUTED = '#aab5d6';
const CARD = '#121a30';
const LINE = '#26335a';
const CONFIRMED = '#7bd88f';
const REPORTED = '#ffd166';
const OFFICIAL = '#4d8dff';
const CLAIM = '#ff4d5e';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const statusColor = (s) => ({ CONFIRMED, REPORTED, OFFICIAL, CLAIM })[s] ?? MUTED;

// ---------------------------------------------------------------- drawn scenes (104x104, no wrapper)

const ART = {
  tanker: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <path d="M0 74 Q 26 66 52 74 T 104 74 V104 H0 Z" fill="#12365c"/>
    <path d="M0 82 Q 26 74 52 82 T 104 82 V104 H0 Z" fill="#0e2a49"/>
    <path d="M12 64 H92 L84 78 H20 Z" fill="#33456b"/>
    <rect x="20" y="55" width="58" height="9" fill="#41557f"/>
    <rect x="58" y="45" width="18" height="12" fill="#5a6f9a"/>
    <rect x="24" y="49" width="7" height="6" fill="#e8b04b"/>
    <rect x="33" y="49" width="7" height="6" fill="#d96b4b"/>
    <rect x="42" y="49" width="7" height="6" fill="#6fb1d9"/>
    <circle cx="78" cy="30" r="17" fill="#ff7a2f" opacity="0.35"/>
    <path d="M78 8 L84 22 L98 20 L88 31 L98 43 L84 41 L78 55 L72 41 L58 43 L68 31 L58 20 L72 22 Z" fill="#ffb43a"/>
    <path d="M78 15 L82 25 L92 24 L85 32 L92 39 L82 38 L78 47 L74 38 L64 39 L71 32 L64 24 L74 25 Z" fill="#ffe08a"/>
    <circle cx="18" cy="86" r="6" fill="#1a2233"/>
    <g stroke="#1a2233" stroke-width="3">
      <line x1="18" y1="76" x2="18" y2="96"/><line x1="8" y1="86" x2="28" y2="86"/>
      <line x1="11" y1="79" x2="25" y2="93"/><line x1="25" y1="79" x2="11" y2="93"/>
    </g>
    <circle cx="18" cy="86" r="2.4" fill="#ff4d5e"/>`,
  euro: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <circle cx="52" cy="46" r="34" fill="#12305e"/>
    <circle cx="52" cy="46" r="34" fill="none" stroke="#4d8dff" stroke-opacity="0.35"/>
    <g stroke="#9cc2ff" stroke-width="2.5" fill="none">
      <ellipse cx="52" cy="46" rx="30" ry="12"/>
      <ellipse cx="52" cy="46" rx="30" ry="12" transform="rotate(60 52 46)"/>
      <ellipse cx="52" cy="46" rx="30" ry="12" transform="rotate(120 52 46)"/>
    </g>
    <circle cx="52" cy="46" r="6" fill="#eaf2ff"/>
    <g transform="translate(18,74)">
      <rect x="0" y="0" width="30" height="20" rx="3" fill="#c8102e"/>
      <rect x="9" y="0" width="5" height="20" fill="#fff"/>
      <rect x="0" y="7.5" width="30" height="5" fill="#fff"/>
    </g>
    <g transform="translate(56,74)">
      <rect x="0" y="0" width="10" height="20" fill="#0055a4"/>
      <rect x="10" y="0" width="10" height="20" fill="#fff"/>
      <rect x="20" y="0" width="10" height="20" fill="#ef4135"/>
    </g>`,
  kyiv: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <rect x="22" y="46" width="58" height="38" rx="3" fill="#33456b"/>
    <rect x="28" y="54" width="11" height="11" fill="#ffd166"/>
    <rect x="45" y="54" width="11" height="11" fill="#6fb1d9"/>
    <rect x="62" y="54" width="11" height="11" fill="#ffd166"/>
    <path d="M22 46 L38 32 L52 40 L66 28 L80 46 Z" fill="#2a3a5e"/>
    <circle cx="58" cy="27" r="15" fill="#ff7a2f" opacity="0.3"/>
    <path d="M58 8 L62 19 L72 18 L64 27 L70 38 L58 32 L48 38 L54 27 L46 18 L56 19 Z" fill="#ffb43a"/>
    <path d="M58 14 L60 21 L67 20 L62 26 L66 33 L58 29 L51 33 L55 26 L50 20 L57 21 Z" fill="#ffe08a"/>
    <g transform="translate(74,12)">
      <rect x="0" y="5" width="13" height="6" rx="2" fill="#d7dfef"/>
      <line x1="-4" y1="0" x2="17" y2="16" stroke="#8fa3c9" stroke-width="1.5"/>
      <line x1="17" y1="0" x2="-4" y2="16" stroke="#8fa3c9" stroke-width="1.5"/>
      <circle cx="-4" cy="0" r="2" fill="#8fa3c9"/><circle cx="17" cy="0" r="2" fill="#8fa3c9"/>
      <circle cx="-4" cy="16" r="2" fill="#8fa3c9"/><circle cx="17" cy="16" r="2" fill="#8fa3c9"/>
    </g>`,
  satellite: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <rect x="8" y="46" width="28" height="14" rx="2" fill="#12305e" stroke="#4d8dff" stroke-width="1.5"/>
    <rect x="68" y="46" width="28" height="14" rx="2" fill="#12305e" stroke="#4d8dff" stroke-width="1.5"/>
    <g stroke="#4d8dff" stroke-opacity="0.5">
      <line x1="15" y1="46" x2="15" y2="60"/><line x1="22" y1="46" x2="22" y2="60"/><line x1="29" y1="46" x2="29" y2="60"/>
      <line x1="75" y1="46" x2="75" y2="60"/><line x1="82" y1="46" x2="82" y2="60"/><line x1="89" y1="46" x2="89" y2="60"/>
    </g>
    <rect x="40" y="44" width="24" height="18" rx="4" fill="#c9d3ee"/>
    <rect x="44" y="48" width="16" height="10" rx="2" fill="#0d2417" stroke="#7bd88f"/>
    <text x="52" y="56" text-anchor="middle" font-family="${F}" font-size="7" font-weight="800" fill="#9ef0b2">AI</text>
    <path d="M52 44 Q58 30 64 44 Z" fill="#e7b15a"/>
    <g stroke="#ff4d5e" stroke-opacity="0.65" fill="none" stroke-width="1.6">
      <path d="M66 24 Q74 18 82 24"/><path d="M70 20 Q76 16 82 20"/>
    </g>`,
  israel: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <rect x="20" y="26" width="64" height="52" fill="#f4f7ff"/>
    <rect x="20" y="34" width="64" height="8" fill="#2a5bd7"/>
    <rect x="20" y="62" width="64" height="8" fill="#2a5bd7"/>
    <g fill="none" stroke="#2a5bd7" stroke-width="4">
      <path d="M52 40 L60 54 L44 54 Z"/>
      <path d="M52 60 L44 46 L60 46 Z"/>
    </g>`,
  flood: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <path d="M0 72 Q 20 64 40 72 T 80 72 T 104 70 V104 H0 Z" fill="#12365c"/>
    <path d="M0 82 Q 20 74 40 82 T 80 82 T 104 80 V104 H0 Z" fill="#0e2a49"/>
    <rect x="34" y="38" width="36" height="34" fill="#33456b"/>
    <path d="M28 40 L52 22 L76 40 Z" fill="#41557f"/>
    <rect x="46" y="52" width="12" height="12" fill="#ffd166"/>
    <g stroke="#6fb1d9" stroke-width="2" stroke-linecap="round">
      <line x1="20" y1="16" x2="14" y2="28"/><line x1="34" y1="12" x2="28" y2="24"/><line x1="48" y1="16" x2="42" y2="28"/>
      <line x1="62" y1="12" x2="56" y2="24"/><line x1="76" y1="16" x2="70" y2="28"/>
    </g>`,
  mexico: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <rect x="22" y="24" width="20" height="56" fill="#006847"/>
    <rect x="42" y="24" width="20" height="56" fill="#fff"/>
    <rect x="62" y="24" width="20" height="56" fill="#ce1126"/>
    <circle cx="52" cy="52" r="8" fill="none" stroke="#8b5a2b" stroke-width="2"/>`,
  gavel: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <rect x="30" y="60" width="44" height="6" rx="2" fill="#e7b15a"/>
    <rect x="46" y="66" width="12" height="14" rx="2" fill="#c98f3f"/>
    <g transform="rotate(-35 52 40)">
      <rect x="36" y="34" width="32" height="12" rx="2" fill="#e7b15a"/>
      <rect x="44" y="46" width="8" height="18" rx="2" fill="#c98f3f"/>
    </g>`,
  thermo: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <rect x="44" y="16" width="16" height="56" rx="8" fill="#1a2233" stroke="#8fa3c9" stroke-width="2"/>
    <rect x="48" y="36" width="8" height="36" rx="4" fill="#ff4d5e"/>
    <circle cx="52" cy="78" r="12" fill="#ff4d5e"/>
    <text x="52" y="101" text-anchor="middle" font-family="${F}" font-size="9" font-weight="700" fill="#6f86b5">+2.05C</text>`,
};

const icon = (x, y, name, s = 0.42) => `<g transform="translate(${x},${y}) scale(${s})">${ART[name]}</g>`;

function pill(x, y, text, color, w) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="18" rx="9" fill="${color}" opacity="0.16"/>
    <rect x="${x}" y="${y}" width="${w}" height="18" rx="9" fill="none" stroke="${color}" stroke-opacity="0.55"/>
    <text x="${x + w / 2}" y="${y + 13}" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" letter-spacing="1" fill="${color}">${esc(text)}</text>
  </g>`;
}

function card(s) {
  const { x, y } = s, w = 308, h = 186;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${CARD}" stroke="${LINE}"/>
    <clipPath id="c${x}${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16"/></clipPath>
    <g clip-path="url(#c${x}${y})"><rect x="${x}" y="${y}" width="5" height="${h}" fill="${s.color}"/></g>
    ${pill(x + 14, y + 12, s.region, s.color, Math.max(40, s.region.length * 6.2 + 14))}
    ${icon(x + 246, y + 8, s.art, 0.5)}
    ${s.head.map((t, i) => `<text x="${x + 14}" y="${y + 62 + i * 24}" font-family="${F}" font-size="21" font-weight="800" fill="${INK}" letter-spacing="-0.3">${esc(t)}</text>`).join('')}
    ${s.body.map((t, i) => `<text x="${x + 14}" y="${y + 120 + i * 15}" font-family="${F}" font-size="12.5" fill="${MUTED}">${esc(t)}</text>`).join('')}
    <text x="${x + 14}" y="${y + 174}" font-family="${F}" font-size="9" font-weight="700" letter-spacing="1.4" fill="${statusColor(s.status)}">${esc(s.status)}</text>
    <text x="${x + 14 + s.status.length * 7}" y="${y + 174}" font-family="${F}" font-size="9" font-weight="700" letter-spacing="1.4" fill="#62709a">- ${esc(s.source)}</text>
  </g>`;
}

// ---------------------------------------------------------------- data

const leads = [
  { region: 'MIDDLE EAST', regionW: 96, color: CLAIM, art: 'tanker', status: 'CONFIRMED', source: 'REUTERS',
    head: ['TANKER BLAST', 'IN HORMUZ'], body: ['Oil tanker hits a sea mine leaving the', 'Strait of Hormuz, and catches fire.'] },
  { region: 'UKRAINE', regionW: 30, color: REPORTED, art: 'kyiv', status: 'CONFIRMED', source: 'BBC',
    head: ['KYIV STRIKE', 'KILLS FOUR'], body: ['Russian strike hits a shopping centre', 'in Obolon; Germany summons ambassador.'] },
  { region: 'EUROPE', regionW: 46, color: OFFICIAL, art: 'euro', status: 'CONFIRMED', source: 'REUTERS',
    head: ['NUCLEAR PACT'], body: ['Denmark and France sign a declaration to', 'cooperate on nuclear deterrence.'] },
  { region: 'US & TECH', regionW: 58, color: CONFIRMED, art: 'satellite', status: 'REPORTED', source: 'CNBC',
    head: ['NVIDIA CHIP', 'SCANDAL'], body: ["Chips 'trained an Iranian satellite' as", 'its CEO faces the Senate.'] },
  { region: 'MIDDLE EAST', regionW: 96, color: CLAIM, art: 'israel', status: 'REPORTED', source: 'REUTERS',
    head: ['ISRAEL: EISENKOT', 'GAINS'], body: ["Netanyahu's rival is back on track after", 'allies break with Bennett.'] },
  { region: 'ASIA', regionW: 28, color: REPORTED, art: 'flood', status: 'CONFIRMED', source: 'BBC',
    head: ['NEPAL FLOOD', 'TOLL 5,366'], body: ["Overall death toll from August's", 'floods rises to 5,366.'] },
  { region: 'AMERICAS', regionW: 62, color: OFFICIAL, art: 'mexico', status: 'CONFIRMED', source: 'REUTERS',
    head: ['MEXICO-RUSSIA', 'TALKS'], body: ['Sheinbaum says citizens are being', 'recruited to fight in Ukraine.'] },
  { region: 'UNITED STATES', regionW: 80, color: CLAIM, art: 'gavel', status: 'CONFIRMED', source: 'WSJ',
    head: ['FIRING SQUAD', 'CLEARED'], body: ['Appeals court lets the Army execute', 'Nidal Hasan at Fort Hood.'] },
  { region: 'GLOBAL', regionW: 40, color: CONFIRMED, art: 'thermo', status: 'OFFICIAL', source: 'WMO',
    head: ['EL NIÑO', 'RECORD'], body: ["The UN says 2026's El Niño is the", 'strongest since records began.'] },
];

const also = [
  ['SYRIA', 'eligible for US military aid'],
  ['IRAN', "US cuts UAE branches of Pakistan's bank"],
  ['KUWAIT', 'Army faults radar in deadly drone attack'],
  ['SAUDI ARABIA', 'Houthi missile debris hits Riyadh tower'],
  ['GERMANY', 'Embassy damaged; ambassador summoned'],
  ['PHILIPPINES', 'Sara Duterte impeachment trial opens'],
  ['MALAYSIA', 'Ex-PM Muhyiddin cleared of sedition'],
  ['KOREA', "Ex-first lady's 5-year term upheld"],
  ['JAPAN', 'Hypersonic glider test reported'],
  ['AUSTRALIA', 'ASIO warns of copycat attack risk'],
  ['ARGENTINA', 'Bars central bank from printing money'],
  ['PERU', 'Powerful waves close dozens of ports'],
  ['COLOMBIA', 'Armed men hold about 20 hostages'],
  ['HAITI', 'Salvadoran troops arrive to fight gangs'],
  ['SUDAN', 'US seeks 60-90-day ceasefire'],
  ['USA', 'Epstein estate to pay $35m to accusers'],
  ['MAURITANIA', 'Atlantic boat toll reaches 224'],
  ['VATICAN', 'Commission faults Church on abuse'],
];

const timeline = [
  ['OVERNIGHT', 'Russia hits Odesa cargo ships'],
  ['EARLY THU', 'Kyiv centre hit; four killed'],
  ['MORNING', 'Denmark-France nuclear pact'],
  ['DAYTIME', 'Nvidia CEO faces the Senate'],
  ['EVENING', 'UN: El Niño strongest on record'],
];

// ---------------------------------------------------------------- layout

const cols = [32, 358, 684];
const rows = [206, 400, 594];
const cards = leads.map((s, i) => card({ ...s, x: cols[i % 3], y: rows[Math.floor(i / 3)] }));

const alsoCols = cols.map((x, c) => {
  const items = also.slice(c * 6, c * 6 + 6);
  return items.map(([region, text], i) =>
    `<text x="${x}" y="${826 + i * 21}" font-family="${F}" font-size="10.5" fill="#9aa6c9"><tspan font-weight="800" fill="#dbe3f7">${esc(region)}</tspan><tspan fill="#62709a"> · </tspan>${esc(text)}</text>`
  ).join('');
}).join('');

const timelineItems = timeline.map(([when, text], i) => {
  const x = 32 + i * 192;
  return `<g>
    <text x="${x}" y="158" font-family="${F}" font-size="9" font-weight="800" letter-spacing="1.6" fill="#ff6b78">${esc(when)}</text>
    <text x="${x}" y="176" font-family="${F}" font-size="10.5" fill="#c3cce6">${esc(text)}</text>
  </g>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#080d1a"/><stop offset="0.55" stop-color="#0d1428"/><stop offset="1" stop-color="#111a33"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.1" r="0.5">
      <stop offset="0" stop-color="#2a4a8a" stop-opacity="0.5"/><stop offset="1" stop-color="#2a4a8a" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1.1" fill="#33477a" opacity="0.3"/>
    </pattern>
  </defs>

  <rect width="1024" height="1024" fill="url(#bg)"/>
  <rect width="1024" height="1024" fill="url(#glow)"/>
  <rect width="1024" height="1024" fill="url(#dots)" opacity="0.45"/>

  <rect x="36" y="30" width="8" height="26" rx="2" fill="#ff4d5e"/>
  <text x="54" y="51" font-family="${F}" font-size="17" font-weight="800" letter-spacing="6" fill="#ff6b78">THE WORLD IN ONE DAY</text>
  <text x="988" y="46" text-anchor="end" font-family="${F}" font-size="14" font-weight="700" letter-spacing="2" fill="#6f7ca3">THURSDAY - ALL TIMES UTC</text>
  <text x="988" y="70" text-anchor="end" font-family="${F}" font-size="14" font-weight="700" letter-spacing="2" fill="#9aa6c9">32 STORIES - 11 REGIONS - ALL DATED</text>

  <text x="34" y="126" font-family="${F}" font-size="70" font-weight="800" letter-spacing="-2" fill="#ffffff">3 DECEMBER 2026</text>

  <line x1="32" y1="142" x2="992" y2="142" stroke="#223055" stroke-width="1.5"/>
  ${timelineItems}
  <line x1="32" y1="190" x2="992" y2="190" stroke="#223055" stroke-width="1.5"/>

  ${cards.join('')}

  <line x1="32" y1="792" x2="992" y2="792" stroke="#223055" stroke-width="1.5"/>
  <text x="32" y="812" font-family="${F}" font-size="12" font-weight="800" letter-spacing="2.4" fill="#ff6b78">ALSO ON 3 DECEMBER</text>
  <text x="992" y="812" text-anchor="end" font-family="${F}" font-size="10" font-weight="700" letter-spacing="1.6" fill="#62709a">18 MORE STORIES</text>
  ${alsoCols}

  <line x1="32" y1="958" x2="992" y2="958" stroke="#223055" stroke-width="1.5"/>
  <text x="32" y="980" font-family="${F}" font-size="11" fill="#93a0c6">All stories happened or were first reported on 3 December 2026. Sources: Reuters, AP, BBC, CNBC, WSJ, WMO, Al Jazeera.</text>
  <text x="992" y="1002" text-anchor="end" font-family="${F}" font-size="10" font-weight="700" letter-spacing="2.2" fill="#55628a">MAKE.FUN - DAILY WORLD NEWS</text>
</svg>`;

writeFileSync(new URL('./entry.svg', import.meta.url), svg);
console.log('wrote entry.svg', svg.length, 'bytes');
