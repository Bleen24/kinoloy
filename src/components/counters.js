// Wargame-style unit counters drawn from the free-text unit names in data/vietnam.js.
// Symbols follow the generic NATO convention (APP-6): a framed box with a branch sign and a size mark above it.

const SIZES = [
  [/frontul|armata/i, 'XXXX'],
  [/corpul|corpurile/i, 'XXX'],
  [/divizi/i, 'XX'],
  [/brigad|grupul|gruparea/i, 'X'],
  [/regiment/i, 'III'],
  [/batalion|\bRAR\b|BLT/i, 'II'],
  [/compani/i, 'I'],
];
const PLURAL = /diviziile|regimentele|brigăzile|batalioanele|corpurile|companiile/i;
// The size word that appears first in the name wins; with a plural ("Diviziile 5, 7 și 9"), the plural word wins.
function sizeOf(name) {
  const pl = name.match(PLURAL);
  const text = pl ? pl[0] : name;
  let best = ['', Infinity];
  SIZES.forEach(([re, mark]) => { const m = text.match(re); if (m && m.index < best[1]) best = [mark, m.index]; });
  return best[0];
}

const BRANCHES = [
  [/blindat/i, 'armor'],
  [/aeropurtat/i, 'airborne'],
  [/infanteri\w* marin|marines/i, 'marines'],
  [/cavalerie blindat/i, 'armor'],
  [/cavalerie/i, 'aircav'],
  [/artilerie/i, 'artillery'],
  [/geniu/i, 'engineer'],
  [/aviați|aerian|aeriene|aviatie|apărare aerian/i, 'air'],
  [/marina|flota|nave/i, 'naval'],
  [/poliți/i, 'police'],
  [/forțe speciale|comando/i, 'special'],
  [/ranger/i, 'ranger'],
  [/elicopter|transport/i, 'aviation'],
  [/gheril|việt cộng|fnl|locale|teritorial|clandestin|bình xuyên/i, 'guerrilla'],
  [/consilier|maag|macv|comandament|misiun|instructor/i, 'hq'],
];

// Entries that are governments or diplomatic parties, not formations: no counter.
const POLITICAL = /administrați|guvern|autorități|frontul național|sua, vietnamul|guvernul revoluționar/i;

const ABBR = ['ARVN', 'PAVN', 'MACV', 'MAAG', 'RAR', 'BLT', 'DAO', 'Việt Minh', 'Việt Cộng', 'FNL'];
const SHORT = { 'Việt Minh': 'VM', 'Việt Cộng': 'VC' };

const SIDE_TAG = { N: 'PAVN', S: 'ARVN', U: 'US', F: 'FR', V: 'ANZ', D: '' };
function label(name, side, branch) {
  const nums = name.match(/\b\d{1,3}[A-Z]?\b/g);
  if (nums) return nums[0];
  const hit = ABBR.find(a => name.includes(a));
  if (hit) return SHORT[hit] || hit;
  return side === 'N' && branch === 'guerrilla' ? 'VC' : SIDE_TAG[side];
}

// "Diviziile 308, 312 și 316 Việt Minh" becomes three counters; "Divizia 3 Infanterie" stays one.
export function countersFor(units) {
  const out = [];
  units.forEach(({ side, name }) => {
    if (POLITICAL.test(name)) return;
    const size = sizeOf(name);
    const branch = (BRANCHES.find(([re]) => re.test(name)) || [, 'infantry'])[1];
    const pl = name.match(PLURAL);
    const nums = pl ? name.slice(pl.index).match(/\b\d{1,3}[A-Z]?\b/g) || [] : / și \d/.test(name) ? name.match(/\b\d{1,3}[A-Z]?\b/g) : [];
    const parts = nums.length > 1 ? nums.map(n => ({ text: n })) : [{ text: label(name, side, branch) }];
    parts.slice(0, 4).forEach(p => out.push({ side, name, size, branch, text: p.text }));
  });
  return out;
}

// Branch sign inside a 30x20 frame.
const SIGN = {
  infantry: '<path d="M1 1L29 19M29 1L1 19"/>',
  armor: '<rect x="7" y="5" width="16" height="10" rx="5"/>',
  airborne: '<path d="M1 1L29 19M29 1L1 19"/><path d="M10 17q2.5-4 5 0q2.5-4 5 0"/>',
  marines: '<path d="M1 1L29 19M29 1L1 19"/><path d="M8 16q2-2 4 0t4 0t4 0t4 0"/>',
  aircav: '<path d="M1 19L29 1"/><path d="M9 6l3 3 3-3 3 3 3-3" />',
  artillery: '<circle cx="15" cy="10" r="3.4" class="fill"/>',
  engineer: '<path d="M9 13V7h12v6M15 7v6"/>',
  air: '<path d="M15 10c-3-5-9-5-9 0s6 5 9 0c3-5 9-5 9 0s-6 5-9 0z"/>',
  aviation: '<path d="M8 6l14 8M8 14l14-8"/><circle cx="15" cy="10" r="1.8" class="fill"/>',
  naval: '<path d="M15 4v12M11 7h8M9 12q6 7 12 0"/>',
  police: '<text x="15" y="14.5">MP</text>',
  special: '<text x="15" y="14.5">SF</text>',
  ranger: '<path d="M1 1L29 19M29 1L1 19"/><text x="15" y="8.6" class="small">R</text>',
  guerrilla: '<path d="M1 1L29 19M29 1L1 19"/><text x="15" y="18.4" class="small">G</text>',
  hq: '<text x="15" y="14.5">HQ</text>',
};

export function counterHtml(c, color) {
  return '<div class="vn-counter" style="--side:' + color + '" title="' + c.name.replace(/"/g, '&quot;') + '">' +
    '<i>' + c.size + '</i>' +
    '<svg viewBox="-1 -1 32 22" aria-hidden="true"><rect x="0" y="0" width="30" height="20" class="frame"/>' + SIGN[c.branch] + '</svg>' +
    '<b>' + c.text + '</b></div>';
}

// Position along a polyline (array of [lat,lng]) at t in 0..1, by segment length in degrees.
export function along(coords, t) {
  const seg = coords.slice(1).map((p, i) => Math.hypot(p[0] - coords[i][0], p[1] - coords[i][1]));
  let d = seg.reduce((a, b) => a + b, 0) * t;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? Math.min(1, d / seg[i]) : 1, a = coords[i], b = coords[i + 1];
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    }
    d -= seg[i];
  }
  return coords[coords.length - 1];
}
