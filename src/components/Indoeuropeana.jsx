import { tr, language } from '../i18n'
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Search, Sparkles, Globe2, Loader2, ExternalLink, MoveRight } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import './indoeuropeana.css';
import data from '../data/indoeuropeana.json';
import { pages } from '../seo';
import { lookup, langName, branchOf, codeOf, PLACES } from './indoeuropeana/wiktionary';

const { roots, langs, branches, groups, types, homeland } = data;
const en = language === 'en';
const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[*₀-₉ʰʷ'’·()]/g, '').replace(/^(a|to)\s+/, '').trim();
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const TYPE_COLOR = { v: '#e0b060', s: '#7ad0c8', a: '#c9a0f0' };
const BRANCH_ORDER = Object.keys(branches);
const branchLabel = b => en ? branches[b].en : branches[b].label;
const langLabel = code => langs[code] ? (en ? langs[code].en : langs[code].n) : langName(code, en);

// Roots are addressed by an ASCII spelling of the reconstruction: *ph₂tḗr → ph2ter.
const SUB = { '₁': '1', '₂': '2', '₃': '3', 'ʰ': 'h', 'ʷ': 'w' };
const slug = root => root.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[₁₂₃ʰʷ]/g, c => SUB[c]).replace(/[^a-z0-9-]/gi, '').toLowerCase();
for (const r of roots) r.id = slug(r.root);

// Every attested form, Romanian relative and reconstruction points back to its root.
const index = new Map();
const put = (key, value) => { const k = fold(key); if (k && !index.has(k)) index.set(k, value); };
for (const r of roots) {
  put(r.root, { r });
  for (const [code, form] of Object.entries(r.forms)) for (const f of form.split(/,\s*/)) put(f, { r, code, w: f });
  for (const w of r.ro) put(w.w, { r, code: 'ro', w: w.w });
}
// The meaning words ("tată", "horse") only suggest a root: they are not always its descendants.
const aliases = roots.flatMap(r => [...r.sens.split(/,\s*/), ...r.en.split(/,\s*/)].map(a => [fold(a), { r, alias: a }]));
const suggestionsFor = q => {
  const k = fold(q);
  if (!k) return [];
  const hits = [];
  for (const [key, v] of index) if (key.startsWith(k)) hits.push([key, v]);
  for (const [key, v] of aliases) if (key.startsWith(k) && !hits.some(([, h]) => h.r === v.r)) hits.push(['~' + key + v.r.id, v]);
  return hits.slice(0, 9);
};

function basePath() { return pages.indoeuropeana[0]; }
function paramFromUrl() {
  if (typeof window === 'undefined') return null;
  const rest = window.location.pathname.slice(basePath().length + 1);
  return rest ? decodeURIComponent(rest.split('/')[0]) : null;
}

// Curve from the homeland to a language, bowed to one side so the lines fan out.
function arc(a, b) {
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const d = [b[0] - a[0], b[1] - a[1]];
  const c = [mid[0] - d[1] * .18, mid[1] + d[0] * .18];
  return Array.from({ length: 25 }, (_, i) => {
    const t = i / 24, u = 1 - t;
    return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
  });
}

function IEMap({ points, rootLabel, focus }) {
  const box = useRef(null), state = useRef(null);
  useEffect(() => {
    let alive = true;
    import('leaflet').then(({ default: L }) => {
      if (!alive) return;
      const map = L.map(box.current, {
        center: [45, 30], zoom: 3, minZoom: 2, maxZoom: 8, zoomSnap: .25, zoomDelta: .5, zoomControl: false,
        scrollWheelZoom: true, wheelPxPerZoomLevel: 110, worldCopyJump: true, attributionControl: false
      });
      L.control.attribution({ prefix: false }).addAttribution('Tiles © <a href="https://www.esri.com" target="_blank" rel="noopener noreferrer">Esri</a>, HERE, Garmin, © OpenStreetMap').addTo(map);
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16 }).addTo(map);
      const zoomClass = () => box.current?.classList.toggle('ie-low', map.getZoom() < 4.5);
      map.on('zoomend', zoomClass);
      state.current = { L, map, layer: L.layerGroup().addTo(map) };
      draw();
    });
    return () => { alive = false; state.current?.map.remove(); state.current = null; };
  }, []);
  const draw = () => {
    const s = state.current;
    if (!s) return;
    const { L, map, layer } = s;
    layer.clearLayers();
    const home = homeland.at;
    for (const p of points) {
      const color = branches[p.b]?.color || '#aaa';
      L.polyline(arc(home, p.at), { color, weight: p.code === focus ? 2.4 : 1.2, opacity: p.code === focus ? .95 : .45, interactive: false }).addTo(layer);
    }
    for (const p of points) {
      const color = branches[p.b]?.color || '#aaa';
      const icon = L.divIcon({
        className: 'ie-pin' + (p.code === focus ? ' on' : ''), iconSize: null,
        html: `<span style="--c:${color}"><i></i><b>${esc(p.w)}</b><small>${esc(langLabel(p.code))}</small></span>`
      });
      L.marker(p.at, { icon, title: langLabel(p.code) + ': ' + p.w, riseOnHover: true, zIndexOffset: p.code === focus ? 1000 : 0 }).addTo(layer);
    }
    L.marker(home, {
      icon: L.divIcon({ className: 'ie-home', iconSize: null, html: `<span><i></i><b>${esc(rootLabel)}</b><small>${esc(tr('proto-indo-europeană'))}</small></span>` }),
      zIndexOffset: 2000, interactive: false
    }).addTo(layer);
    const all = [home, ...points.map(p => p.at)];
    map.fitBounds(L.latLngBounds(all), { padding: [40, 40], maxZoom: 5, animate: false });
    box.current.classList.toggle('ie-low', map.getZoom() < 4.5);
  };
  useEffect(draw, [points, focus, rootLabel]);
  return <div className="ie-map" ref={box} aria-label={tr('Harta urmașilor rădăcinii')} />;
}

function BranchList({ items, focus }) {
  const by = new Map();
  for (const it of items) {
    const b = it.b || 'alte';
    if (!by.has(b)) by.set(b, []);
    by.get(b).push(it);
  }
  const order = [...BRANCH_ORDER, 'alte'].filter(b => by.has(b));
  return <div className="ie-branches">
    {order.map(b => <section key={b} style={{ '--c': branches[b]?.color || '#8a7f68' }}>
      <h3>{b === 'alte' ? tr('Alte limbi') : branchLabel(b)}</h3>
      <ul>{by.get(b).map((it, i) => <li key={it.code + it.w + i} className={it.code === focus ? 'on' : ''}>
        <small>{langLabel(it.code)}</small><b>{it.w}</b>
      </li>)}</ul>
    </section>)}
  </div>;
}

function Romanian({ list }) {
  if (!list.length) return <div className="ie-ro"><h3>{tr('În română')}</h3><p className="ie-empty">{tr('Româna nu are niciun cuvânt din această rădăcină.')}</p></div>;
  return <div className="ie-ro">
    <h3>{tr('În română')}</h3>
    <ul>{list.map(w => <li key={w.w}>
      <i style={{ background: TYPE_COLOR[w.t] }} title={types[w.t]} />
      <b>{w.w}</b><span>{types[w.t] && <em>{types[w.t]}. </em>}{w.s}</span>
    </li>)}</ul>
  </div>;
}

function Curated({ r, focus, open }) {
  const points = useMemo(() => Object.entries(r.forms).filter(([c]) => langs[c])
    .map(([code, w]) => ({ code, w, b: langs[code].b, at: langs[code].at })), [r]);
  return <article className="ie-result">
    <header className="ie-head">
      <span className="ie-badge">{tr(groups[r.group])}</span>
      <h2>{r.root}</h2>
      <p><b>{en ? r.en : r.sens}</b>{!en && <span> · engl. {r.en}</span>}</p>
    </header>
    <IEMap points={points} rootLabel={r.root} focus={focus} />
    <p className="ie-hint">{tr('Rotița mouse-ului face zoom unde e cursorul. Fiecare linie pleacă din stepa pontică, unde se vorbea probabil limba-mamă, acum 6.000 de ani.')}</p>
    <div className="ie-grid">
      <div>
        <h3 className="ie-h">{tr('Urmașii, pe ramuri')}</h3>
        <BranchList items={points} focus={focus} />
      </div>
      <div>
        <aside className="ie-note"><Sparkles size={15} /><p>{r.note}</p></aside>
        <Romanian list={r.ro} />
      </div>
    </div>
    <p className="ie-src">{tr('Formele sunt redactate de Kino Loy după dicționarele etimologice indo-europene.')} <a href={`https://en.wiktionary.org/wiki/Reconstruction:Proto-Indo-European/${encodeURIComponent(r.root.replace(/^\*/, ''))}`} target="_blank" rel="noopener noreferrer">{tr('Vezi rădăcina în Wiktionary')} <ExternalLink size={12} /></a></p>
  </article>;
}

function Live({ word, open, alias }) {
  const [state, setState] = useState({ loading: true });
  useEffect(() => {
    let live = true;
    setState({ loading: true });
    lookup(word).then(r => live && setState({ r })).catch(() => live && setState({ error: true }));
    return () => { live = false; };
  }, [word]);
  const r = state.r;
  const points = useMemo(() => {
    if (!r) return [];
    const seen = new Set(), out = [];
    for (const it of r.items) {
      if (it.bor || !PLACES[it.code] || seen.has(it.code)) continue;
      seen.add(it.code);
      out.push({ code: it.code, w: it.w, b: branchOf(it.code), at: PLACES[it.code] });
    }
    return out;
  }, [r]);
  if (state.loading) return <div className="ie-wait"><Loader2 className="ie-spin" size={20} /> {tr('Urc pe firul cuvântului în Wiktionary, până la rădăcina indo-europeană…')}</div>;
  if (!r) return <div className="ie-wait">{tr('N-am găsit cuvântul')} „{word}” {tr('în Wiktionary.')}</div>;
  const curated = r.root && roots.find(x => fold(x.root) === fold(r.root));
  const list = r.items.filter(it => !it.bor && !/-pro$/.test(it.code)).map(it => ({ ...it, b: branchOf(it.code) }));
  const ro = r.items.filter(it => it.code === 'ro').map(it => ({ w: it.w, t: it.bor ? 's' : 'v', s: '' }));
  return <article className="ie-result">
    <header className="ie-head">
      <span className="ie-badge live">{tr('Căutare live în Wiktionary')}</span>
      <h2>{word}</h2>
      {r.root ? <p><b>{r.root}</b>{r.sens && <span> · „{r.sens}”</span>}</p>
        : <p>{tr('Wiktionary nu duce acest cuvânt până la o rădăcină indo-europeană. Poate e un împrumut din altă familie de limbi, sau originea lui e necunoscută.')}</p>}
    </header>
    {r.chain.length > 0 && <ol className="ie-chain">
      <li><span><small>{r.lang && codeOf(r.lang) ? langName(codeOf(r.lang), en) : r.lang}</small><b>{word}</b></span></li>
      {r.chain.map((c, i) => <li key={i}><MoveRight size={16} /><span><small>{langName(c.code, en)}</small><b>{c.f}</b>{c.s && <em>„{c.s}”</em>}</span></li>)}
    </ol>}
    {alias && alias.r !== curated && <button className="ie-curated alias" onClick={() => open(alias.r.id)}>{tr('Pentru sensul')} „{alias.alias}”, {tr('indo-europeana avea rădăcina')} <b>{alias.r.root}</b>. {tr('Vezi harta ei')} →</button>}
    {curated && <button className="ie-curated" onClick={() => open(curated.id)}>{tr('Rădăcina are o fișă completă:')} <b>{curated.root}</b> · {en ? curated.en : curated.sens} →</button>}
    {points.length > 0 && <>
      <IEMap points={points} rootLabel={r.root} />
      <div className="ie-grid">
        <div>
          <h3 className="ie-h">{tr('Urmașii, pe ramuri')}</h3>
          <BranchList items={list.slice(0, 160)} />
        </div>
        <div>{ro.length > 0 && <Romanian list={ro} />}</div>
      </div>
    </>}
    {r.root && !points.length && <p className="ie-empty">{tr('Pagina rădăcinii nu listează încă urmași.')}</p>}
    <p className="ie-src">{tr('Sursă:')} <a href={`https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`} target="_blank" rel="noopener noreferrer">Wiktionary</a>
      {r.root && <>, <a href={`https://en.wiktionary.org/wiki/Reconstruction:Proto-Indo-European/${encodeURIComponent(r.root.replace(/^\*/, ''))}`} target="_blank" rel="noopener noreferrer">{r.root}</a></>}
      {' '}(CC BY-SA 4.0). {tr('Textul e preluat automat și poate conține greșeli.')}</p>
  </article>;
}

function Landing({ open }) {
  const daily = roots[Math.floor(Date.now() / 864e5) % roots.length];
  return <div className="ie-landing">
    <button className="ie-daily" onClick={() => open(daily.id)}>
      <small>{tr('RĂDĂCINA ZILEI')}</small>
      <b>{daily.root}</b>
      <span>{en ? daily.en : daily.sens} · {['sa', 'grc', 'la', 'en', 'ru'].filter(c => daily.forms[c]).map(c => daily.forms[c]).join(' · ')}</span>
      <p>{daily.note}</p>
    </button>
    <h2 className="ie-h2">{tr('O familie de 3 miliarde de vorbitori')}</h2>
    <p className="ie-lead">{tr('Acum vreo 6.000 de ani, în stepele de la nord de Marea Neagră, un popor de păstori și călăreți vorbea o limbă pe care n-a scris-o nimeni. Din ea coboară sanscrita, greaca, latina (deci și româna), limbile germanice, celtice, slave, baltice, armeana, albaneza și altele dispărute, ca hitita și toharica. Lingviștii au reconstituit-o comparând urmașii: steluța arată că o formă e reconstituită, nu atestată.')}</p>
    <ul className="ie-legend">{BRANCH_ORDER.map(b => <li key={b} style={{ '--c': branches[b].color }}><i />{branchLabel(b)}</li>)}</ul>
    <div className="ie-groups">
      {Object.entries(groups).map(([key, label]) => {
        const list = roots.filter(r => r.group === key);
        return <section key={key}>
          <h3>{tr(label)}</h3>
          <div>{list.map(r => <button key={r.id} onClick={() => open(r.id)}>
            <b>{r.root}</b><span>{en ? r.en : r.sens}</span>
          </button>)}</div>
        </section>;
      })}
    </div>
  </div>;
}

export default function Indoeuropeana({ back }) {
  const [param, setParam] = useState(paramFromUrl);
  const [query, setQuery] = useState('');
  const [focus, setFocus] = useState(false);
  const top = useRef(null);

  useEffect(() => {
    const pop = () => setParam(paramFromUrl());
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, []);

  const hit = param && (roots.find(r => r.id === param) ? { r: roots.find(r => r.id === param) } : index.get(fold(param)));
  const aliasHit = !hit && param && aliases.find(([k]) => k === fold(param))?.[1];
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const label = hit ? hit.r.root : param;
    document.title = (label ? label + ' · ' : '') + pages.indoeuropeana[1] + ' · Kino Loy';
  }, [param]);

  const open = w => {
    const clean = w.trim().replace(/^(a|to)\s+/i, '');
    if (!clean) return;
    const path = basePath() + '/' + encodeURIComponent(clean);
    if (window.location.pathname !== path) window.history.pushState({}, '', path);
    setParam(clean); setQuery(''); setFocus(false);
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const home = () => { window.history.pushState({}, '', basePath()); setParam(null); };
  const suggestions = useMemo(() => suggestionsFor(query), [query]);

  return <div className="ie-page" ref={top}>
    <div className="ie-top">
      <button className="ie-back" onClick={param ? home : back}><ArrowLeft size={16} /> {param ? tr('Toate rădăcinile') : 'Kino Loy'}</button>
      <form className="ie-search" role="search" onSubmit={e => { e.preventDefault(); open(query); }}>
        <Search size={17} />
        <input value={query} onChange={e => setQuery(e.target.value)} onFocus={() => setFocus(true)}
          onBlur={() => setTimeout(() => setFocus(false), 150)}
          placeholder={tr('Orice cuvânt, din orice limbă: frate, wheel, Herz, noapte…')} aria-label={tr('Caută un cuvânt')} />
        <button type="submit">{tr('Caută')}</button>
        {focus && query && <ul className="ie-suggest">
          {suggestions.map(([key, v]) => <li key={key}><button type="button" onMouseDown={() => open(v.w || v.r.id)}>
            <b>{v.w || v.alias || v.r.root}</b>
            <small>{v.code ? langLabel(v.code) + ' · ' : ''}{v.r.root} {en ? v.r.en : v.r.sens}</small>
          </button></li>)}
          <li><button type="button" className="ie-live" onMouseDown={() => open(query)}>
            <Globe2 size={14} /> {tr('Caută')} „{query}” {tr('în Wiktionary')}
          </button></li>
        </ul>}
      </form>
    </div>
    <header className={'ie-title' + (param ? ' compact' : '')}>
      <small>{tr('ATLAS INDO-EUROPEAN')}</small>
      <h1>{tr('Rădăcini indo-europene')}</h1>
      {!param && <p>{tr('Caută un cuvânt în orice limbă și urcă pe firul lui până la rădăcina indo-europeană, apoi vezi pe hartă cum a ajuns în sanscrită, greacă, latină, română, engleză sau rusă.')} {roots.length} {tr('rădăcini scrise de mână și orice alt cuvânt căutat live în Wiktionary.')}</p>}
    </header>
    {!param && <Landing open={open} />}
    {param && hit && <Curated key={hit.r.id} r={hit.r} focus={hit.code} open={open} />}
    {param && !hit && <Live key={param} word={param} open={open} alias={aliasHit} />}
  </div>;
}
