// The 3 December 2026 front page, edition 5: 13 lead cards, a day timeline, a world map,
// 14 "also" one-liners and "why it matters" notes. Pure SVG -> PNG; every mark drawn here.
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
  syria: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <rect x="22" y="28" width="60" height="16" fill="#1a7a4a"/>
    <rect x="22" y="44" width="60" height="16" fill="#f4f7ff"/>
    <rect x="22" y="60" width="60" height="16" fill="#111"/>
    <g fill="#ce1126"><circle cx="40" cy="52" r="2.6"/><circle cx="52" cy="52" r="2.6"/><circle cx="64" cy="52" r="2.6"/></g>`,
  pakistan: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <rect x="22" y="26" width="60" height="52" fill="#01411c"/>
    <rect x="22" y="26" width="14" height="52" fill="#f4f7ff"/>
    <circle cx="56" cy="50" r="12" fill="#f4f7ff"/>
    <circle cx="61" cy="46" r="10" fill="#01411c"/>
    <path d="M64 40 L66 45 L71 45 L67 48 L68 53 L64 50 L60 53 L61 48 L57 45 L62 45 Z" fill="#f4f7ff"/>`,
  argentina: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <rect x="22" y="26" width="60" height="16" fill="#74acdf"/>
    <rect x="22" y="42" width="60" height="16" fill="#f4f7ff"/>
    <rect x="22" y="58" width="60" height="16" fill="#74acdf"/>
    <circle cx="52" cy="50" r="6" fill="#f6b40e"/>
    <g stroke="#f6b40e" stroke-width="1.4">
      <line x1="52" y1="41" x2="52" y2="38"/><line x1="52" y1="59" x2="52" y2="62"/>
      <line x1="43" y1="50" x2="40" y2="50"/><line x1="61" y1="50" x2="64" y2="50"/>
      <line x1="46" y1="44" x2="44" y2="42"/><line x1="58" y1="56" x2="60" y2="58"/>
      <line x1="58" y1="44" x2="60" y2="42"/><line x1="46" y1="56" x2="44" y2="58"/>
    </g>`,
  sudan: `
    <rect x="0" y="0" width="104" height="104" rx="16" fill="#0b1a2e"/>
    <rect x="22" y="26" width="60" height="16" fill="#d21034"/>
    <rect x="22" y="42" width="60" height="16" fill="#f4f7ff"/>
    <rect x="22" y="58" width="60" height="16" fill="#111"/>
    <path d="M22 26 L44 50 L22 74 Z" fill="#007229"/>`,
};

const icon = (x, y, name, s = 0.38) => `<g transform="translate(${x},${y}) scale(${s})">${ART[name]}</g>`;

function pill(x, y, text, color) {
  const w = Math.max(30, text.length * 5.2 + 10);
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="15" rx="7.5" fill="${color}" opacity="0.16"/>
    <rect x="${x}" y="${y}" width="${w}" height="15" rx="7.5" fill="none" stroke="${color}" stroke-opacity="0.55"/>
    <text x="${x + w / 2}" y="${y + 10.5}" text-anchor="middle" font-family="${F}" font-size="8" font-weight="700" letter-spacing="0.8" fill="${color}">${esc(text)}</text>
  </g>`;
}

function card(s, x, y) {
  const w = 187, h = 206;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${CARD}" stroke="${LINE}"/>
    <clipPath id="c${x}${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/></clipPath>
    <g clip-path="url(#c${x}${y})"><rect x="${x}" y="${y}" width="4" height="${h}" fill="${s.color}"/></g>
    ${pill(x + 9, y + 9, s.region, s.color)}
    ${icon(x + 136, y + 7, s.art)}
    ${s.head.map((t, i) => `<text x="${x + 9}" y="${y + 56 + i * 18}" font-family="${F}" font-size="16.5" font-weight="800" fill="${INK}" letter-spacing="-0.2">${esc(t)}</text>`).join('')}
    ${s.body.map((t, i) => `<text x="${x + 9}" y="${y + 110 + i * 12.5}" font-family="${F}" font-size="10" fill="${MUTED}">${esc(t)}</text>`).join('')}
    <text x="${x + 9}" y="${y + 158}" font-family="${F}" font-size="7.5" font-style="italic" fill="#8f9bbd">${esc(s.why)}</text>
    <text x="${x + 9}" y="${y + 196}" font-family="${F}" font-size="7.5" font-weight="700" letter-spacing="1.1" fill="${statusColor(s.status)}">${esc(s.status)}</text>
    <text x="${x + 9 + s.status.length * 5.6}" y="${y + 196}" font-family="${F}" font-size="7.5" font-weight="700" letter-spacing="1.1" fill="#62709a">- ${esc(s.source)}</text>
  </g>`;
}

const leads = [
  { region: 'MIDDLE EAST', color: CLAIM, art: 'tanker', status: 'CONFIRMED', source: 'REUTERS',
    head: ['TANKER BLAST', 'IN HORMUZ'], body: ['Oil tanker hits a sea mine', 'leaving the Strait of Hormuz,', 'and catches fire.'], why: 'Why: a chokepoint for world oil.' },
  { region: 'UKRAINE', color: REPORTED, art: 'kyiv', status: 'CONFIRMED', source: 'BBC',
    head: ['KYIV STRIKE', 'KILLS FOUR'], body: ['Russian strike hits a', 'shopping centre in Obolon;', 'Germany summons ambassador.'], why: 'Why: civilian deaths raise the stakes.' },
  { region: 'EUROPE', color: OFFICIAL, art: 'euro', status: 'CONFIRMED', source: 'REUTERS',
    head: ['NUCLEAR', 'PACT'], body: ['Denmark and France sign a', 'declaration to cooperate on', 'nuclear deterrence.'], why: "Why: Europe's nuclear umbrella widens." },
  { region: 'US & TECH', color: CONFIRMED, art: 'satellite', status: 'REPORTED', source: 'CNBC',
    head: ['NVIDIA CHIP', 'SCANDAL'], body: ["Chips 'trained an Iranian", "satellite' as its CEO", 'faces the Senate.'], why: 'Why: AI chips in the China-Iran row.' },
  { region: 'MIDDLE EAST', color: CLAIM, art: 'israel', status: 'REPORTED', source: 'REUTERS',
    head: ['ISRAEL:', 'EISENKOT', 'GAINS'], body: ["Netanyahu's rival is back", 'on track after allies', 'break with Bennett.'], why: "Why: a deal could end Netanyahu's run." },
  { region: 'ASIA', color: REPORTED, art: 'flood', status: 'CONFIRMED', source: 'BBC',
    head: ['NEPAL FLOOD', 'TOLL 5,366'], body: ["Overall death toll from", "August's floods rises to", '5,366.'], why: 'Why: the monsoon toll keeps climbing.' },
  { region: 'AMERICAS', color: OFFICIAL, art: 'mexico', status: 'CONFIRMED', source: 'REUTERS',
    head: ['MEXICO-RUSSIA', 'TALKS'], body: ['Sheinbaum says citizens', 'are being recruited to', 'fight in Ukraine.'], why: 'Why: the war reaches Latin America.' },
  { region: 'UNITED STATES', color: CLAIM, art: 'gavel', status: 'CONFIRMED', source: 'WSJ',
    head: ['FIRING SQUAD', 'CLEARED'], body: ['Appeals court lets the', 'Army execute Nidal', 'Hasan at Fort Hood.'], why: 'Why: first US military execution since 1961.' },
  { region: 'GLOBAL', color: CONFIRMED, art: 'thermo', status: 'OFFICIAL', source: 'WMO',
    head: ['EL NIÑO', 'RECORD'], body: ["The UN says 2026's El Niño", 'is the strongest since', 'records began.'], why: 'Why: first month above 2C.' },
  { region: 'MIDDLE EAST', color: CLAIM, art: 'syria', status: 'OFFICIAL', source: 'FED REGISTER',
    head: ['SYRIA GETS', 'US ARMS'], body: ['Trump deems Syria eligible', 'to receive US military', 'assistance.'], why: 'Why: a return to US arms after war.' },
  { region: 'ASIA', color: REPORTED, art: 'pakistan', status: 'OFFICIAL', source: 'REUTERS',
    head: ['PAKISTAN', 'BANK CUT'], body: ['US cuts UAE branches of', 'United Bank over Iran', 'sanctions evasion.'], why: "Why: sanctions squeeze Iran's lifeline." },
  { region: 'AMERICAS', color: OFFICIAL, art: 'argentina', status: 'REPORTED', source: 'AL JAZEERA',
    head: ['ARGENTINA', 'BANK CURB'], body: ['Bars the central bank from', 'printing money to fund', 'government spending.'], why: "Why: Milei's budget rules face a vote." },
  { region: 'AFRICA', color: REPORTED, art: 'sudan', status: 'REPORTED', source: 'REUTERS',
    head: ['SUDAN', 'CEASEFIRE'], body: ['US seeks a 60-90-day', 'humanitarian ceasefire', 'in the war.'], why: 'Why: Washington pushes a ceasefire.' },
];

const also = [
  ['KUWAIT', 'Army faults radar in deadly drone attack'],
  ['SAUDI ARABIA', 'Houthi missile debris hits Riyadh tower'],
  ['GERMANY', 'Embassy damaged; ambassador summoned'],
  ['PHILIPPINES', 'Sara Duterte impeachment trial opens'],
  ['MALAYSIA', 'Ex-PM Muhyiddin cleared of sedition'],
  ['KOREA', "Ex-first lady's 5-year term upheld"],
  ['JAPAN', 'Hypersonic glider test reported'],
  ['AUSTRALIA', 'ASIO warns of copycat attack risk'],
  ['PERU', 'Powerful waves close dozens of ports'],
  ['COLOMBIA', 'Armed men hold about 20 hostages'],
  ['HAITI', 'Salvadoran troops arrive to fight gangs'],
  ['MAURITANIA', 'Atlantic boat toll reaches 224'],
  ['VATICAN', 'Commission faults Church on abuse'],
  ['USA', 'Epstein estate to pay $35m to accusers'],
];

const timeline = [
  ['OVERNIGHT', 'Russia hits Odesa cargo ships'],
  ['EARLY THU', 'Kyiv centre hit; four killed'],
  ['MORNING', 'Denmark-France nuclear pact'],
  ['DAYTIME', 'Nvidia CEO faces the Senate'],
  ['EVENING', 'UN: El Niño strongest on record'],
];

const cols = [28, 223, 418, 613, 808];
const rows = [142, 356, 570];
const cards = leads.map((s, i) => {
  if (i < 3) return card(s, cols[i], rows[0]);
  return card(s, cols[(i - 3) % 5], rows[1 + Math.floor((i - 3) / 5)]);
}).join('');

const timelineBlock = `<g>
  <rect x="613" y="142" width="382" height="206" rx="12" fill="${CARD}" stroke="${LINE}"/>
  <text x="629" y="168" font-family="${F}" font-size="11" font-weight="800" letter-spacing="2.4" fill="#ff6b78">THE DAY, IN ORDER</text>
  <line x1="646" y1="184" x2="646" y2="330" stroke="#223055" stroke-width="1.5"/>
  ${timeline.map(([when, text], i) => `
    <circle cx="646" cy="${196 + i * 30}" r="3.5" fill="#ff4d5e"/>
    <text x="660" y="${200 + i * 30}" font-family="${F}" font-size="9" font-weight="800" letter-spacing="1.2" fill="#ff6b78">${esc(when)}</text>
    <text x="740" y="${200 + i * 30}" font-family="${F}" font-size="10.5" fill="#c3cce6">${esc(text)}</text>`).join('')}
</g>`;

const alsoItems = also.map(([region, text], i) => {
  const x = 348 + (i % 2) * 324;
  const y = 836 + Math.floor(i / 2) * 17;
  return `<text x="${x}" y="${y}" font-family="${F}" font-size="9.5" fill="#9aa6c9"><tspan font-weight="800" fill="#dbe3f7">${esc(region)}</tspan><tspan fill="#62709a"> · </tspan>${esc(text)}</text>`;
}).join('');

const pins = [[220, 42], [200, 36], [178, 22], [162, 20], [72, 30], [66, 50], [244, 34], [104, 86], [184, 66], [94, 52], [284, 26], [280, 86]];
const map = `<g transform="translate(28,822)">
  <rect x="0" y="0" width="300" height="112" rx="12" fill="#0b1a2e" stroke="${LINE}"/>
  <g fill="#1d2c4d" stroke="#2a3d68" stroke-width="1">
    <path d="M48 16 L92 10 L118 26 L108 54 L78 66 L56 46 Z"/>
    <path d="M92 66 L118 60 L128 92 L108 108 L92 92 Z"/>
    <path d="M158 14 L184 8 L194 26 L174 38 L156 28 Z"/>
    <path d="M164 42 L194 38 L204 68 L188 98 L168 88 L158 62 Z"/>
    <path d="M194 8 L274 4 L290 36 L260 56 L220 48 L198 32 Z"/>
    <path d="M264 72 L296 68 L300 88 L274 94 Z"/>
  </g>
  ${pins.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#ff4d5e" stroke="#ffffff" stroke-width="0.9"/>`).join('')}
</g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <rect width="1024" height="1024" fill="#0a1020"/>
  <rect width="1024" height="360" fill="#0d1428" opacity="0.65"/>
  <rect width="1024" height="1024" fill="url(#g)"/>
  <defs>
    <radialGradient id="g" cx="0.85" cy="0.06" r="0.55">
      <stop offset="0" stop-color="#2a4a8a" stop-opacity="0.4"/><stop offset="1" stop-color="#2a4a8a" stop-opacity="0"/>
    </radialGradient>
    <pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#33477a" opacity="0.28"/></pattern>
  </defs>
  <rect width="1024" height="1024" fill="url(#d)" opacity="0.5"/>

  <rect x="28" y="26" width="7" height="22" rx="2" fill="#ff4d5e"/>
  <text x="44" y="45" font-family="${F}" font-size="15" font-weight="800" letter-spacing="5.5" fill="#ff6b78">THE WORLD IN ONE DAY</text>
  <text x="996" y="40" text-anchor="end" font-family="${F}" font-size="12.5" font-weight="700" letter-spacing="2" fill="#6f7ca3">THURSDAY - ALL TIMES UTC</text>
  <text x="996" y="60" text-anchor="end" font-family="${F}" font-size="12.5" font-weight="700" letter-spacing="2" fill="#9aa6c9">32 STORIES - 12 REGIONS - ALL DATED</text>

  <text x="26" y="118" font-family="${F}" font-size="64" font-weight="800" letter-spacing="-1.8" fill="#ffffff">3 DECEMBER 2026</text>

  ${cards}
  ${timelineBlock}

  <line x1="28" y1="784" x2="996" y2="784" stroke="#223055" stroke-width="1.5"/>
  <text x="28" y="812" font-family="${F}" font-size="10.5" font-weight="800" letter-spacing="2.2" fill="#ff6b78">WHERE IT HAPPENED</text>
  ${map}
  <text x="348" y="812" font-family="${F}" font-size="10.5" font-weight="800" letter-spacing="2.2" fill="#ff6b78">ALSO ON 3 DECEMBER</text>
  ${alsoItems}

  <line x1="28" y1="958" x2="996" y2="958" stroke="#223055" stroke-width="1.5"/>
  <text x="28" y="980" font-family="${F}" font-size="9.5" fill="#93a0c6">All stories happened or were first reported on 3 December 2026. Sources: Reuters, AP, BBC, CNBC, WSJ, WMO, Al Jazeera.</text>
  <text x="996" y="1002" text-anchor="end" font-family="${F}" font-size="9.5" font-weight="700" letter-spacing="2" fill="#55628a">MAKE.FUN - DAILY WORLD NEWS</text>
</svg>`;

writeFileSync(new URL('./entry.svg', import.meta.url), svg);
console.log('wrote entry.svg', svg.length, 'bytes');
