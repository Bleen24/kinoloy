// Live lookup for words that are not in the curated families.
// Wiktionary (CC BY-SA) answers cross-origin requests when the URL has origin=*.

export const LANGS = {
  ro: 'română', la: 'latină', 'la-vul': 'latina populară', 'la-lat': 'latina târzie', 'la-med': 'latina medievală',
  LL: 'latina târzie', VL: 'latina populară', ML: 'latina medievală', 'la-new': 'latina modernă',
  grc: 'greacă veche', el: 'greacă', gkm: 'greacă bizantină', cu: 'slava veche', sla: 'slavă', orv: 'slava răsăriteană veche',
  'sla-pro': 'proto-slavă', 'ine-pro': 'proto-indo-europeană', 'itc-pro': 'proto-italică', 'gem-pro': 'proto-germanică',
  'cel-gau': 'galică', 'ira-pro': 'proto-iraniană', it: 'italiană', fr: 'franceză', frm: 'franceza medie', fro: 'franceza veche',
  es: 'spaniolă', pt: 'portugheză', ca: 'catalană', oc: 'occitană', rm: 'retoromană', sc: 'sardă', fur: 'friulană',
  rup: 'aromână', ruq: 'meglenoromână', ruo: 'istroromână', dlm: 'dalmată', en: 'engleză', de: 'germană', gmh: 'germana medie',
  nl: 'neerlandeză', ru: 'rusă', uk: 'ucraineană', bg: 'bulgară', sr: 'sârbă', sh: 'sârbo-croată', hr: 'croată', pl: 'poloneză',
  cs: 'cehă', sk: 'slovacă', sl: 'slovenă', hu: 'maghiară', tr: 'turcă', ota: 'turca otomană', fa: 'persană', ar: 'arabă',
  sq: 'albaneză', he: 'ebraică', nah: 'nahuatl', 'sq-pro': 'proto-albaneză', 'trk-pro': 'proto-turcică', hy: 'armeană'
}
const RO_NAMES = Object.fromEntries(Object.entries({
  it: 'italiană', fr: 'franceză', es: 'spaniolă', pt: 'portugheză', ca: 'catalană', en: 'engleză', de: 'germană', ru: 'rusă',
  bg: 'bulgară', sr: 'sârbă', pl: 'poloneză', hu: 'maghiară', tr: 'turcă', sq: 'albaneză', el: 'greacă', la: 'latină',
  oc: 'provensală', uk: 'ucraineană', cs: 'cehă'
}).map(([code, name]) => [name, code]))
const EN_NAMES = {
  ro: 'Romanian', la: 'Latin', 'la-vul': 'Vulgar Latin', 'la-lat': 'Late Latin', LL: 'Late Latin', VL: 'Vulgar Latin',
  'la-med': 'Medieval Latin', ML: 'Medieval Latin', 'la-new': 'New Latin', grc: 'Ancient Greek', el: 'Greek', gkm: 'Byzantine Greek',
  cu: 'Old Church Slavonic', sla: 'Slavic', orv: 'Old East Slavic', 'sla-pro': 'Proto-Slavic', 'ine-pro': 'Proto-Indo-European',
  'itc-pro': 'Proto-Italic', 'gem-pro': 'Proto-Germanic', 'cel-gau': 'Gaulish', it: 'Italian', fr: 'French', fro: 'Old French',
  es: 'Spanish', pt: 'Portuguese', ca: 'Catalan', en: 'English', de: 'German', ru: 'Russian', uk: 'Ukrainian', bg: 'Bulgarian',
  sr: 'Serbian', sh: 'Serbo-Croatian', pl: 'Polish', cs: 'Czech', hu: 'Hungarian', tr: 'Turkish', ota: 'Ottoman Turkish',
  fa: 'Persian', ar: 'Arabic', sq: 'Albanian', rup: 'Aromanian', nl: 'Dutch'
}
export const langName = (code, en) => (en ? EN_NAMES[code] : LANGS[code]) || code
export const COUSINS = ['it', 'fr', 'es', 'pt', 'ca', 'oc', 'rm', 'sc', 'rup', 'en', 'de']
const LATIN = new Set(['la', 'la-vul', 'la-lat', 'la-med', 'LL', 'VL', 'ML', 'la-new'])

async function wikitext(host, page) {
  const url = `https://${host}/w/api.php?action=parse&format=json&origin=*&redirects=1&prop=wikitext&page=${encodeURIComponent(page)}`
  const res = await fetch(url)
  if (!res.ok) return null
  const json = await res.json()
  return json.parse?.wikitext?.['*'] ?? null
}

// Split "a|b|t=c" at the top level only, so nested templates and links stay whole.
function splitArgs(body) {
  const out = []; let depth = 0, cur = ''
  for (let i = 0; i < body.length; i++) {
    const two = body.slice(i, i + 2)
    if (two === '{{' || two === '[[') { depth++; cur += two; i++; continue }
    if (two === '}}' || two === ']]') { depth--; cur += two; i++; continue }
    if (body[i] === '|' && depth === 0) { out.push(cur); cur = ''; continue }
    cur += body[i]
  }
  out.push(cur)
  const pos = [], named = {}
  for (const a of out) {
    const m = a.match(/^\s*([a-z0-9]+)\s*=(.*)$/s)
    if (m && isNaN(+m[1])) named[m[1]] = m[2].trim(); else pos.push(a.trim())
  }
  return { pos, named }
}

// Every top-level template in order of appearance.
function templates(text) {
  const found = []
  for (let i = 0; i < text.length; i++) {
    if (text.slice(i, i + 2) !== '{{') continue
    let depth = 0, j = i
    for (; j < text.length; j++) {
      if (text.slice(j, j + 2) === '{{') { depth++; j++ } else if (text.slice(j, j + 2) === '}}') { depth--; j++; if (!depth) break }
    }
    const body = text.slice(i + 2, j - 1)
    const [name, ...rest] = splitArgs(body).pos
    found.push({ name: name.trim(), start: i, end: j + 1, ...splitArgs(rest.length ? body.slice(body.indexOf('|') + 1) : '') })
    i = j
  }
  return found
}

const cleanTerm = t => (t || '').replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1').replace(/<[^>]+>/g, '').trim()

// Render wikitext to [{ text, i }] runs: italic marks foreign forms.
export function plain(text, render = () => null) {
  let out = '', last = 0
  for (const t of templates(text)) {
    out += text.slice(last, t.start)
    out += render(t) ?? ''
    last = t.end
  }
  out += text.slice(last)
  out = out.replace(/<ref[^>]*\/>/g, '').replace(/<ref[\s\S]*?<\/ref>/g, '').replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\[\[(?:Fișier|File|Imagine|Category|Categorie):[^\]]*\]\]/gi, '')
    .replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1').replace(/\[https?:\S+ ([^\]]+)\]/g, '$1')
    .replace(/<[^>]+>/g, '').replace(/'''/g, '').replace(/[ \t]+/g, ' ').trim()
  return out.split(/''/).map((s, n) => ({ text: s, i: n % 2 === 1 })).filter(r => r.text)
}

function enRender(t) {
  const { name, pos, named } = t
  const q = g => g ? ` (“${cleanTerm(g)}”)` : ''
  if (/^(inh|der|bor|lbor|slbor|obor|ubor|uder|learned borrowing|clq|calque|psm)\+?$/.test(name)) {
    const term = cleanTerm(pos[2])
    const prefix = name.endsWith('+') ? ({ inh: 'Inherited from ', der: 'Derived from ', bor: 'Borrowed from ' }[name.slice(0, -1)] || '') : ''
    return `${prefix}${EN_NAMES[pos[1]] || pos[1]}${term && term !== '-' ? ` ''${term}''` : ''}${q(named.t || named.gloss || pos[4])}`
  }
  if (name === 'cog' || name === 'cognate' || name === 'noncog') return `${EN_NAMES[pos[0]] || pos[0]} ''${cleanTerm(pos[1])}''${q(named.t || pos[3])}`
  if (name === 'm' || name === 'l' || name === 'mention') return `''${cleanTerm(pos[2] || pos[1])}''${q(named.t || pos[3])}`
  if (name === 'gloss') return `(“${pos[0]}”)`
  if (/^(af|affix|suffix|prefix|compound|com)$/.test(name)) return pos.slice(1).filter(Boolean).map(cleanTerm).join(' + ')
  if (name === 'unk' || name === 'unknown') return 'Of unknown origin'
  if (name === 'unc' || name === 'uncertain') return 'Of uncertain origin'
  return ''
}

function section(text, startRe, stopRe) {
  const m = text.match(startRe)
  if (!m) return ''
  const rest = text.slice(m.index + m[0].length)
  const stop = rest.search(stopRe)
  return stop < 0 ? rest : rest.slice(0, stop)
}

function listWords(block) {
  const words = []
  for (const line of block.split('\n')) {
    if (!/^[*:]/.test(line.trim()) && !/\{\{(col|der|rel)\d?(-u)?\|/.test(line)) continue
    for (const t of templates(line)) {
      if (/^(l|l-self)$/.test(t.name) && t.pos[0] === 'ro') words.push(cleanTerm(t.pos[1]))
      if (/^(col|der|rel)\d?(-u)?$/.test(t.name) && t.pos[0] === 'ro') words.push(...t.pos.slice(1).map(w => cleanTerm(w.split('<')[0])))
    }
    for (const m of line.matchAll(/\[\[([^|\]#:]+)(?:#[^|\]]*)?(?:\|[^\]]*)?\]\]/g)) if (!/\{\{/.test(line) || /^\*\s*\[\[/.test(line.trim())) words.push(m[1].trim())
  }
  return [...new Set(words.filter(w => w && w.length < 40))]
}

async function fromRo(word) {
  const text = await wikitext('ro.wiktionary.org', word)
  if (!text) return null
  const ro = section(text, /=+\s*\{\{limba\|ron\}\}\s*=+/, /\n=+\s*\{\{limba\|/)
  if (!ro) return null
  const part = name => section(ro, new RegExp('\\{\\{-' + name + '-[^}]*\\}\\}'), /\{\{-[a-zăîâșț]+-[^}]*\}\}/)
  const ety = part('etimologie').trim()
  const defLine = ro.split('\n').find(l => /^#[^:*#]/.test(l))
  // "Din latină ''[[casa]]''": the direct source, used when the English entry has no templates.
  const src = ety.match(/(latina populară|latina târzie|latină|slavă(?: \(?veche\)?)?|slavonă|neogreacă|greacă(?: veche)?|franceză|italiană|germană|turcă|maghiară|bulgară|sârbă|rusă|ucraineană|polonă|engleză|spaniolă|albaneză|săsească)\)?\s+''\[\[([^\]|]+)(?:\|[^\]]*)?\]\]''/)
  const cousins = []
  for (const m of ety.matchAll(/([a-zăîâșț]+)\s+''\[\[([^\]|]+)(?:\|[^\]]*)?\]\]''/g)) {
    const code = RO_NAMES[m[1]]
    if (code && code !== 'la') cousins.push([code, m[2]])
  }
  return {
    ety: ety ? plain(ety.replace(/\{\{-[^}]*\}\}/g, ''), t => t.name === 'm' || t.name === 'f' || t.name === 'n' ? '' : null) : null,
    def: defLine ? plain(defLine.replace(/^#\s*/, '')).map(r => r.text).join('').replace(/\s+/g, ' ') : null,
    deriv: listWords(part('deriv')),
    comp: listWords(part('comp')),
    rel: listWords(part('apr')),
    source: src ? { l: src[1].replace(/[()]/g, ''), f: src[2].trim(), code: src[1].startsWith('latin') ? 'la' : null } : null,
    cousins
  }
}

async function fromEn(word) {
  const text = await wikitext('en.wiktionary.org', word)
  if (!text) return null
  const ro = section(text, /(^|\n)==Romanian==\s*\n/, /\n==[^=]/)
  if (!ro) return null
  const ety = section(ro, /===Etymology( 1)?===\s*\n/, /\n===/).trim()
  const chain = [], cousins = []
  for (const t of templates(ety)) {
    const base = t.name.replace(/\+$/, '')
    if (/^(inh|der|bor|lbor|slbor|obor|ubor|uder|learned borrowing|clq|calque)$/.test(base) && t.pos[0] === 'ro') {
      const f = cleanTerm(t.pos[2])
      const older = /^(inh|der|uder)$/.test(base)
      if (f && f !== '-' && (!chain.length || older)) chain.push({ code: t.pos[1], f, s: cleanTerm(t.named.t || t.named.gloss || t.pos[4] || ''), kind: base })
    }
    if (t.name === 'cog' || t.name === 'cognate') cousins.push([t.pos[0], cleanTerm(t.pos[1])])
    if (t.name === 'etymon' && t.pos[0] === 'ro') {
      for (const arg of t.pos.slice(1)) {
        const m = arg.match(/^:?(inh|der|bor|lbor|calque)?\|?([a-zA-Z-]+):([^<]+)/)
        if (m && !chain.length) chain.push({ code: m[2], f: cleanTerm(m[3]), s: '', kind: m[1] || 'der' })
      }
    }
  }
  const related = listWords(section(ro, /====(Related terms|Derived terms)====\s*\n/, /\n===/) + '\n' +
    section(ro, /====Derived terms====\s*\n/, /\n===/))
  return { ety: ety ? plain(ety, enRender) : null, chain, cousins, related }
}

// The Latin entry lists the descendants: Romanian learned borrowings and the Romance cousins.
async function latinDescendants(term) {
  const page = term.normalize('NFD').replace(/[\u0304\u0306]/g, '').normalize('NFC')
  if (page.startsWith('*')) return null
  const text = await wikitext('en.wiktionary.org', page)
  if (!text) return null
  const la = section(text, /(^|\n)==Latin==\s*\n/, /\n==[^=]/)
  const desc = section(la, /=+Descendants=+\s*\n/, /\n=+[^=\n]+=+\s*\n/)
  const out = []
  for (const line of desc.split('\n')) {
    for (const t of templates(line)) {
      if (!/^(desc|desctree|l)$/.test(t.name)) continue
      const bor = 'bor' in t.named || 'lbor' in t.named || 'lbor' === t.pos[2]
      for (const w of t.pos.slice(1).filter(x => x && !/[=]/.test(x))) out.push({ code: t.pos[0], w: cleanTerm(w), bor })
    }
  }
  return out
}

export async function lookup(word) {
  const [ro, en] = await Promise.all([fromRo(word).catch(() => null), fromEn(word).catch(() => null)])
  if (!ro && !en) return null
  const chain = en?.chain?.length ? en.chain : ro?.source ? [ro.source] : []
  const latin = chain.find(c => LATIN.has(c.code) && !c.f.startsWith('*')) || chain.find(c => c.code === 'la')
  const desc = latin ? await latinDescendants(latin.f).catch(() => null) : null
  const cousins = new Map()
  for (const [code, w] of [...(ro?.cousins || []), ...(en?.cousins || []), ...(desc || []).filter(d => d.code !== 'ro' && !d.bor).map(d => [d.code, d.w])]) {
    if (COUSINS.includes(code) && !cousins.has(code) && w) cousins.set(code, w)
  }
  const family = new Map()
  const add = (w, t, s) => { if (w && w !== word && !family.has(w) && family.size < 14) family.set(w, { w, t, s }) }
  for (const d of desc || []) if (d.code === 'ro') add(d.w, d.bor ? 'n' : 'v', d.bor ? 'împrumut savant din aceeași rădăcină' : 'tot din ' + latin.f)
  // Single words first; multi-word compounds only fill the ring when there is room.
  const single = w => !/[\s]/.test(w) && (w.match(/-/g) || []).length < 2
  const derived = [...new Set([...(ro?.deriv || []), ...(en?.related || [])])]
  for (const w of derived.filter(single)) add(w, 'd')
  for (const w of (ro?.comp || []).filter(single)) add(w, 'd', 'compus')
  if (family.size < 6) for (const w of [...derived, ...(ro?.comp || [])].filter(w => !single(w))) if (family.size < 8) add(w, 'd', 'compus')
  return {
    word, def: ro?.def,
    etyRo: ro?.ety, etyEn: en?.ety,
    chain: [...chain].reverse(),
    words: [...family.values()],
    cog: [...cousins.entries()],
    sources: { ro: !!ro, en: !!en, latin: latin && desc ? latin.f : null }
  }
}
