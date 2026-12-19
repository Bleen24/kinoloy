// Live lookup: any word, in any language, traced back to its Proto-Indo-European root on Wiktionary.
// Wiktionary (CC BY-SA) answers cross-origin requests when the URL has origin=*.

const NAMES = {
  'ine-pro': ['proto-indo-europeană', 'Proto-Indo-European'], 'iir-pro': ['proto-indo-iraniană', 'Proto-Indo-Iranian'],
  'inc-pro': ['proto-indo-ariană', 'Proto-Indo-Aryan'], 'ira-pro': ['proto-iraniană', 'Proto-Iranian'], sa: ['sanscrită', 'Sanskrit'],
  pi: ['pali', 'Pali'], hi: ['hindi', 'Hindi'], ae: ['avestică', 'Avestan'], peo: ['persana veche', 'Old Persian'], pal: ['persana medie', 'Middle Persian'],
  fa: ['persană', 'Persian'], ku: ['kurdă', 'Kurdish'], ps: ['paștună', 'Pashto'], os: ['osetă', 'Ossetian'],
  'grk-pro': ['proto-elenă', 'Proto-Hellenic'], gmy: ['miceniană', 'Mycenaean Greek'], grc: ['greacă veche', 'Ancient Greek'], el: ['greacă', 'Greek'],
  'itc-pro': ['proto-italică', 'Proto-Italic'], la: ['latină', 'Latin'], 'la-vul': ['latina populară', 'Vulgar Latin'], 'la-lat': ['latina târzie', 'Late Latin'],
  osc: ['oscă', 'Oscan'], xum: ['umbriană', 'Umbrian'], ro: ['română', 'Romanian'], rup: ['aromână', 'Aromanian'], it: ['italiană', 'Italian'],
  fr: ['franceză', 'French'], fro: ['franceza veche', 'Old French'], es: ['spaniolă', 'Spanish'], pt: ['portugheză', 'Portuguese'],
  ca: ['catalană', 'Catalan'], oc: ['occitană', 'Occitan'], sc: ['sardă', 'Sardinian'], rm: ['retoromană', 'Romansch'],
  'gem-pro': ['proto-germanică', 'Proto-Germanic'], got: ['gotică', 'Gothic'], ang: ['engleza veche', 'Old English'], en: ['engleză', 'English'],
  enm: ['engleza medie', 'Middle English'], goh: ['germana veche', 'Old High German'], de: ['germană', 'German'], nl: ['neerlandeză', 'Dutch'],
  non: ['norvegiana veche', 'Old Norse'], is: ['islandeză', 'Icelandic'], sv: ['suedeză', 'Swedish'], da: ['daneză', 'Danish'], nb: ['norvegiană', 'Norwegian'],
  'cel-pro': ['proto-celtică', 'Proto-Celtic'], sga: ['irlandeza veche', 'Old Irish'], ga: ['irlandeză', 'Irish'], cy: ['galeză', 'Welsh'],
  br: ['bretonă', 'Breton'], 'cel-gau': ['galică', 'Gaulish'], gd: ['gaelică scoțiană', 'Scottish Gaelic'],
  'ine-bsl-pro': ['proto-balto-slavă', 'Proto-Balto-Slavic'], 'sla-pro': ['proto-slavă', 'Proto-Slavic'], 'bat-pro': ['proto-baltică', 'Proto-Baltic'],
  lt: ['lituaniană', 'Lithuanian'], lv: ['letonă', 'Latvian'], prg: ['prusacă veche', 'Old Prussian'], cu: ['slava veche', 'Old Church Slavonic'],
  orv: ['slava răsăriteană veche', 'Old East Slavic'], ru: ['rusă', 'Russian'], uk: ['ucraineană', 'Ukrainian'], be: ['belarusă', 'Belarusian'],
  pl: ['poloneză', 'Polish'], cs: ['cehă', 'Czech'], sk: ['slovacă', 'Slovak'], bg: ['bulgară', 'Bulgarian'], mk: ['macedoneană', 'Macedonian'],
  sh: ['sârbo-croată', 'Serbo-Croatian'], sl: ['slovenă', 'Slovene'], hy: ['armeană', 'Armenian'], xcl: ['armeana veche', 'Old Armenian'],
  sq: ['albaneză', 'Albanian'], 'sqj-pro': ['proto-albaneză', 'Proto-Albanian'], hit: ['hitită', 'Hittite'], luw: ['luviană', 'Luwian'],
  hlu: ['luviana hieroglifică', 'Hieroglyphic Luwian'], 'ine-ana-pro': ['proto-anatoliană', 'Proto-Anatolian'],
  txb: ['toharica B', 'Tocharian B'], xto: ['toharica A', 'Tocharian A'], 'ine-toc-pro': ['proto-toharică', 'Proto-Tocharian'], 'hyx-pro': ['proto-armeană', 'Proto-Armenian'],
  'gmw-pro': ['proto-germanica de vest', 'Proto-West Germanic']
}
export const codeOf = name => Object.keys(NAMES).find(c => NAMES[c][1] === name)
export const langName = (code, en) => NAMES[code]?.[en ? 1 : 0] || code

const BRANCH = [
  ['indoiraniana', /^(iir|inc|ira|sa|pi|hi|ur|bn|pa|ae|peo|pal|xpr|fa|ku|ps|os|tg|bal|sog|kho)(-|$)/],
  ['elena', /^(grk|gmy|grc|el)(-|$)/],
  ['italica', /^(itc|la|osc|xum|xfa|ro|rup|ruq|it|fr|fro|frm|es|pt|ca|oc|sc|rm|gl|fur|dlm|roa)(-|$)/],
  ['germanica', /^(gem|gmw|gmq|got|ang|en|enm|goh|gmh|de|nl|odt|osx|nds|fy|non|is|fo|sv|da|nb|nn|no|yi|lb)(-|$)/],
  ['celtica', /^(cel|sga|mga|ga|gd|gv|cy|wlm|owl|br|kw|xtg|xcg|xlp|xce)(-|$)/],
  ['baltoslava', /^(ine-bsl|sla|bat|lt|olt|lv|prg|cu|orv|ru|uk|be|pl|cs|sk|bg|mk|sh|sl|zlw|zle|zls|dsb|hsb)(-|$)/],
  ['armeana', /^(hy|xcl|axm|hyx)(-|$)/],
  ['albaneza', /^(sq|sqj|aln|als)(-|$)/],
  ['anatoliana', /^(ine-ana|hit|luw|hlu|xlc|xld|xcr|plq)(-|$)/],
  ['toharica', /^(ine-toc|txb|xto)(-|$)/]
]
export const branchOf = code => BRANCH.find(([, re]) => re.test(code))?.[0] || null

// Where each language was spoken (an approximate centre), for the map.
export const PLACES = {
  sa: [30.5, 75.5], pi: [25.6, 85.1], hi: [28.6, 77.2], ae: [36.5, 61.5], peo: [29.9, 52.9], pal: [31.5, 54], fa: [32.6, 51.6], ku: [36.2, 44],
  ps: [34.5, 69.2], os: [43, 44.7], gmy: [37.7, 22.75], grc: [37.97, 23.72], el: [39.6, 22.4], la: [41.9, 12.5], osc: [40.9, 14.3],
  xum: [43.1, 12.4], ro: [45.3, 25.6], rup: [40.6, 21.2], it: [43.9, 11.2], fr: [48.85, 2.35], fro: [47.4, 1.5], es: [40.4, -3.7],
  pt: [38.7, -9.1], ca: [41.4, 2.2], oc: [43.6, 3.9], sc: [40.1, 9], rm: [46.8, 9.5], got: [46.6, 31.8], ang: [51.1, -1.9],
  en: [53.9, -1.3], enm: [52.2, -0.5], goh: [48.4, 9], de: [50.5, 10.2], nl: [52.4, 4.9], non: [61, 8.5], is: [64.5, -19],
  sv: [59.3, 18.1], da: [55.7, 12.6], nb: [59.9, 10.75], sga: [53.3, -7.9], ga: [53.35, -6.26], gd: [57.2, -4.6], cy: [52.4, -3.9],
  br: [48.1, -3.3], lt: [55, 24.2], lv: [56.9, 24.6], prg: [54.7, 20.5], cu: [42.7, 23.3], orv: [51.5, 31.3], ru: [55.75, 37.6],
  uk: [50.45, 30.5], be: [53.9, 27.6], pl: [52.2, 21], cs: [50.1, 14.4], sk: [48.7, 19.7], bg: [42.6, 25.4], mk: [41.6, 21.7],
  sh: [44.8, 20.5], sl: [46.05, 14.5], hy: [40.2, 44.5], xcl: [39.6, 43.6], sq: [41.3, 19.8], hit: [40, 34.6], luw: [37.4, 32.5],
  txb: [41.7, 82.9], xto: [42.95, 89.2]
}

async function wikitext(page) {
  const url = `https://en.wiktionary.org/w/api.php?action=parse&format=json&origin=*&redirects=1&prop=wikitext&page=${encodeURIComponent(page)}`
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

function templates(text) {
  const found = []
  for (let i = 0; i < text.length; i++) {
    if (text.slice(i, i + 2) !== '{{') continue
    let depth = 0, j = i
    for (; j < text.length; j++) {
      if (text.slice(j, j + 2) === '{{') { depth++; j++ } else if (text.slice(j, j + 2) === '}}') { depth--; j++; if (!depth) break }
    }
    const body = text.slice(i + 2, j - 1)
    const bar = body.indexOf('|')
    found.push({ name: (bar < 0 ? body : body.slice(0, bar)).trim(), ...splitArgs(bar < 0 ? '' : body.slice(bar + 1)) })
    i = j
  }
  return found
}

const clean = t => (t || '').replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1').replace(/<[^>]+>/g, '').replace(/'''?/g, '').trim()

function section(text, startRe, stopRe) {
  const m = text.match(startRe)
  if (!m) return ''
  const rest = text.slice(m.index + m[0].length)
  const stop = rest.search(stopRe)
  return stop < 0 ? rest : rest.slice(0, stop)
}

// All level-2 language sections of a page, as [name, text].
function languages(text) {
  const parts = text.split(/\n(?===[^=])/)
  return parts.map(p => [p.match(/^==\s*([^=]+?)\s*==/)?.[1], p]).filter(([n]) => n)
}

const PREFER = ['Romanian', 'English', 'Latin', 'Ancient Greek', 'German', 'Russian', 'French', 'Italian', 'Spanish']
const ETY = /^(inh|der|bor|lbor|slbor|obor|ubor|uder|learned borrowing|inh\+|der\+|bor\+|lbor\+|m|mention|l)$/

// The etymology chain of the best section: [{ code, f, s }], ending at the PIE root when there is one.
function chainOf(text, want) {
  const order = want ? [want, ...PREFER] : PREFER
  const secs = languages(text).sort(([a], [b]) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99))
  for (const [name, body] of want ? secs.filter(([n]) => n === want) : secs) {
    const ety = section(body, /===\s*Etymology[^=]*===\s*\n/, /\n===/)
    if (!ety) {
      // A form page ("lumina", plural of lumen): hop to the lemma.
      const form = templates(body).find(t => / of$/.test(t.name) && t.pos[1])
      if (form) return { lang: name, chain: [], lemma: { code: form.pos[0], f: clean(form.pos[1]) } }
      continue
    }
    const chain = []
    for (const t of templates(ety)) {
      if (t.name === 'root' && t.pos[1] === 'ine-pro' && t.pos[2]) {
        chain.push({ code: 'ine-pro', f: clean(t.pos[2]), s: '' })
        break
      }
      if (/^(ety|etymon)$/.test(t.name)) {
        for (const arg of t.pos.slice(1)) {
          const m = arg.match(/^([a-zA-Z]{2,3}(?:-[a-zA-Z]+)*):([^<]+)(?:<t:([^>]+)>)?/)
          if (m && !chain.some(c => c.code === m[1])) chain.push({ code: m[1], f: clean(m[2]), s: m[3] || '' })
        }
        continue
      }
      if (!ETY.test(t.name)) continue
      const mention = /^(m|mention|l)$/.test(t.name)
      const code = mention ? t.pos[0] : t.pos[1]
      const f = clean(mention ? (t.pos[1] || t.pos[2]) : t.pos[2])
      if (!code || !f || f === '-') continue
      if (mention && !/-pro$/.test(code)) continue
      if (!chain.some(c => c.code === code)) chain.push({ code, f, s: clean(t.named.t || t.named.gloss || (mention ? t.pos[3] : t.pos[4]) || '') })
      if (code === 'ine-pro') break
    }
    if (chain.length) return { lang: name, chain }
  }
  return null
}

const firstOf = code => Object.entries(NAMES).find(([c]) => c === code)?.[1][1]

const pageOf = ({ code, f }) => f.startsWith('*')
  ? `Reconstruction:${langName(code, true)}/${f.slice(1)}`
  : f.normalize('NFD').replace(/[\u0304\u0306]/g, '').normalize('NFC')

const escapeRe = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Descendant lists; a {{desctree}} only names its subtree, so fetch that page and read its own list.
async function parseDesc(text, depth) {
  const items = [], trees = []
  for (const block of text.split(/=+\s*(?:Descendants|Derived terms)\s*=+\s*\n/).slice(1)) {
    for (const line of block.split('\n')) {
      if (/^=/.test(line)) break
      for (const t of templates(line)) {
        if (!/^(desc|desctree|desc\+)$/.test(t.name)) continue
        const code = t.pos[0], term = clean(t.pos[1] || t.named.alt)
        // {{desc|ro|piște|pește}} lists variants side by side; show them all, not just the first.
        const forms = [...new Set(t.pos.slice(1).map(clean).filter(f => f && f !== '-'))]
        const w = clean(t.named.tr || t.named.ts) || forms.join(' / ') || term
        if (!code || !w || w === '-' || code === 'ine-pro') continue
        items.push({ code, w, bor: 'bor' in t.named || 'lbor' in t.named || 'slb' in t.named })
        const tree = t.name === 'desctree' || /\{\{see desc\}\}/.test(line)
        if (tree && depth > 0 && NAMES[code] && term && budget.left-- > 0) trees.push(descendantsOf(code, term, depth - 1).catch(() => []))
        break
      }
    }
  }
  for (const list of await Promise.all(trees)) items.push(...list)
  return items
}

async function descendantsOf(code, w, depth) {
  const text = await wikitext(pageOf({ code, f: w }))
  if (!text) return []
  const own = section(text, new RegExp('(^|\\n)==\\s*' + escapeRe(langName(code, true)) + '\\s*==\\s*\\n'), /\n==[^=]/)
  return parseDesc(own || text, depth)
}

// Wiktionary names root pages without accents and often without suffixes: *léwk-s-mn̥ lives at lewk-.
function rootNames(root) {
  const bare = root.replace(/^\*/, '')
  const plain = bare.normalize('NFD').replace(/[\u0301\u0300]/g, '').normalize('NFC')
  const base = plain.split('-')[0] + '-'
  return [...new Set([bare, plain, base])]
}

const budget = { left: 40 }

async function rootPage(root) {
  budget.left = 40
  let text = null
  for (const name of rootNames(root)) {
    text = await wikitext('Reconstruction:Proto-Indo-European/' + name)
    if (text) break
  }
  if (!text) return null
  const def = text.split('\n').find(l => /^#[^:*#]/.test(l))
  const all = await parseDesc(text, 3)
  const latin = all.find(i => i.code === 'la' && !i.bor)
  if (latin && !all.some(i => i.code === 'ro')) all.push(...await descendantsOf('la', latin.w, 0).catch(() => []))
  const seen = new Set()
  const items = all.filter(i => !seen.has(i.code + i.w) && seen.add(i.code + i.w))
  return { sens: def ? clean(def.replace(/^#\s*/, '').replace(/\{\{[^}]*\}\}/g, '')) : '', items }
}

// Follow the word's etymology, hopping through older pages, until a PIE root turns up.
export async function lookup(word) {
  let text = await wikitext(word)
  if (!text) text = await wikitext(word.toLowerCase())
  if (!text) return null
  const found = chainOf(text)
  if (!found) return { word, chain: [], root: null, items: [] }
  const chain = [...found.chain]
  let target = found.lemma || chain[chain.length - 1]
  for (let hop = 0; hop < 4 && target && !chain.some(c => c.code === 'ine-pro'); hop++) {
    const next = await wikitext(pageOf(target)).catch(() => null)
    const more = next && chainOf(next, firstOf(target.code))
    if (!more) break
    for (const c of more.chain) if (!chain.some(x => x.code === c.code)) chain.push(c)
    target = more.lemma || (more.chain.length ? chain[chain.length - 1] : null)
  }
  const rootStep = chain.find(c => c.code === 'ine-pro')
  const result = { word, lang: found.lang, chain: chain.filter(c => NAMES[c.code]), root: rootStep?.f || null, sens: rootStep?.s || '', items: [] }
  if (!rootStep) return result
  const page = await rootPage(rootStep.f).catch(() => null)
  if (page) {
    result.sens = result.sens || page.sens
    result.items = page.items
  }
  return result
}
