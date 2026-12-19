import { tr, language } from '../i18n'
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Search, Sparkles, BookOpen, Globe2, Loader2, ExternalLink } from 'lucide-react';
import './etimologie.css';
import data from '../data/etimologie.json';
import { pages } from '../seo';
import { lookup, langName } from './etimologie/wiktionary';

const { families, origins, types } = data;
const en = language === 'en';
const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^a\s+/, '').trim();
const TYPE_COLOR = { v: '#e0b060', d: '#f3e6c4', n: '#7ad0c8', r: '#c9a0f0' };
const TYPE_LABEL = { v: tr('Moștenit sau vechi'), d: tr('Format în română'), n: tr('Împrumut savant'), r: tr('Rudă pe alt drum') };

// Every word of every family points back to its family.
const index = new Map();
for (const f of families) for (const w of [{ w: f.head }, ...f.words]) {
  const key = fold(w.w);
  if (!index.has(key)) index.set(key, { fam: f, w: w.w });
}
const allWords = [...index.values()];

function basePath() { return pages.etimologie[0]; }
function wordFromUrl() {
  if (typeof window === 'undefined') return null;
  const rest = window.location.pathname.slice(basePath().length + 1);
  return rest ? decodeURIComponent(rest.split('/')[0]) : null;
}

function Runs({ runs }) {
  return runs.map((r, i) => r.i ? <i key={i}>{r.text}</i> : <React.Fragment key={i}>{r.text}</React.Fragment>);
}

function Chain({ stages }) {
  return <ol className="et-chain">
    {stages.map((s, i) => <li key={i} className={i === stages.length - 1 ? 'et-now' : ''}>
      <small>{s.l}</small>
      <b>{s.f}</b>
      {s.s && <span>{s.s}</span>}
    </li>)}
  </ol>;
}

// Root in the middle, Romanian words on the inner ring, cousins from other languages on the outer ring.
function FamilyGraph({ root, rootLang, head, words, cog, current, open }) {
  const size = 680, c = size / 2, r1 = 180, r2 = 292;
  const inner = [{ w: head, t: 'v', head: true }, ...words.filter(w => fold(w.w) !== fold(head))];
  const at = (i, n, r, turn = 0) => {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2 + turn;
    return [c + Math.cos(a) * r, c + Math.sin(a) * r, Math.cos(a)];
  };
  const anchor = cos => Math.abs(cos) < .3 ? 'middle' : cos > 0 ? 'start' : 'end';
  return <svg className="et-graph" viewBox={`0 0 ${size} ${size}`} role="img"
    aria-label={tr('Harta familiei de cuvinte')}>
    <defs>
      <radialGradient id="et-glow"><stop offset="0" stopColor="#e0b060" stopOpacity=".35" /><stop offset="1" stopColor="#e0b060" stopOpacity="0" /></radialGradient>
    </defs>
    <circle cx={c} cy={c} r={r2} className="et-ring" />
    <circle cx={c} cy={c} r={r1} className="et-ring" />
    {cog.map(([code], i) => {
      const [x, y] = at(i, cog.length, r2, Math.PI / cog.length);
      return <line key={'l' + code + i} x1={c} y1={c} x2={x} y2={y} className="et-link-far" />;
    })}
    {inner.map((w, i) => {
      const [x, y] = at(i, inner.length, r1);
      return <line key={'k' + w.w} x1={c} y1={c} x2={x} y2={y} stroke={TYPE_COLOR[w.t]} className="et-link" />;
    })}
    <circle cx={c} cy={c} r="120" fill="url(#et-glow)" />
    <circle cx={c} cy={c} r="62" className="et-root" />
    <text x={c} y={c - 8} className="et-root-lang">{rootLang}</text>
    <text x={c} y={c + 18} className="et-root-form">{root.length > 14 ? root.slice(0, 13) + '…' : root}</text>
    {cog.map(([code, w], i) => {
      const [x, y, cos] = at(i, cog.length, r2, Math.PI / cog.length);
      const dx = Math.abs(cos) < .3 ? 0 : cos > 0 ? 10 : -10;
      return <g key={code + w} className="et-far">
        <circle cx={x} cy={y} r="5" />
        <text x={x + dx} y={y + (Math.abs(cos) < .3 ? (y < c ? -12 : 20) : 4)} textAnchor={anchor(cos)}>
          <tspan className="et-far-lang">{code} </tspan>{w}
        </text>
      </g>;
    })}
    {inner.map((w, i) => {
      const [x, y, cos] = at(i, inner.length, r1);
      const on = fold(w.w) === fold(current);
      const dx = Math.abs(cos) < .3 ? 0 : cos > 0 ? 14 : -14;
      const dy = Math.abs(cos) < .3 ? (y < c ? -16 : 24) : 5;
      return <g key={w.w} className={'et-node' + (on ? ' on' : '')} onClick={() => open(w.w)}
        tabIndex="0" role="button" aria-label={w.w}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(w.w); } }}>
        <circle cx={x} cy={y} r={on || w.head ? 9 : 7} fill={TYPE_COLOR[w.t]} />
        <text x={x + dx} y={y + dy} textAnchor={anchor(cos)}>{w.w}</text>
      </g>;
    })}
  </svg>;
}

function Legend() {
  return <ul className="et-legend">
    {Object.entries(TYPE_LABEL).map(([k, v]) => <li key={k}><i style={{ background: TYPE_COLOR[k] }} />{v}</li>)}
    <li><i className="et-far-dot" />{tr('Veri în alte limbi')}</li>
  </ul>;
}

function WordList({ words, current, open }) {
  const groups = ['v', 'd', 'n', 'r'].map(t => [t, words.filter(w => w.t === t)]).filter(([, l]) => l.length);
  return <div className="et-words">
    {groups.map(([t, list]) => <section key={t}>
      <h3 style={{ '--c': TYPE_COLOR[t] }}>{TYPE_LABEL[t]}</h3>
      <ul>{list.map(w => <li key={w.w}>
        <button className={fold(w.w) === fold(current) ? 'on' : ''} onClick={() => open(w.w)}>{w.w}</button>
        {(w.s || w.via) && <span>{w.via && <em>{w.via} </em>}{w.s}</span>}
      </li>)}</ul>
    </section>)}
  </div>;
}

function Cousins({ cog }) {
  if (!cog.length) return null;
  return <div className="et-cousins">
    <h3><Globe2 size={15} /> {tr('Veri în alte limbi')}</h3>
    <ul>{cog.map(([code, w]) => <li key={code + w}><small>{langName(code, en)}</small><b>{w}</b></li>)}</ul>
  </div>;
}

function Curated({ fam, word, open }) {
  const entry = fam.words.find(w => fold(w.w) === fold(word));
  const origin = origins[fam.origin];
  const root = [...fam.chain].reverse().find(st => !st.l.startsWith('român')) || fam.chain[0];
  return <article className="et-result" style={{ '--o': origin.color }}>
    <header className="et-head">
      <span className="et-badge">{tr(origin.label)}</span>
      <h2>{word}</h2>
      {entry && fold(word) !== fold(fam.head)
        ? <p>{entry.s}{entry.via ? ` (${tr('prin')} ${entry.via})` : ''}. {tr('Din familia lui')} <button className="et-inline" onClick={() => open(fam.head)}>{fam.head}</button>, {types[entry.t]}.</p>
        : <p>{fam.sens}</p>}
    </header>
    <div className="et-grid">
      <div className="et-col">
        <h3 className="et-h"><BookOpen size={15} /> {tr('Drumul cuvântului')}</h3>
        <Chain stages={fam.chain.map(s => ({ ...s }))} />
        <aside className="et-note"><Sparkles size={15} /><p>{fam.note}</p></aside>
        <Cousins cog={fam.cog} />
      </div>
      <div className="et-col">
        <h3 className="et-h">{tr('Familia cuvântului')}</h3>
        <FamilyGraph root={root.f === '—' ? fam.chain[fam.chain.length - 1].f : root.f} rootLang={root.l}
          head={fam.head} words={fam.words} cog={fam.cog} current={word} open={open} />
        <Legend />
        <WordList words={fam.words} current={word} open={open} />
      </div>
    </div>
    <p className="et-src">{tr('Familie redactată de Kino Loy după dicționarele etimologice ale limbii române.')} <a href={`https://dexonline.ro/definitie/${encodeURIComponent(word)}`} target="_blank" rel="noopener noreferrer">{tr('Verifică pe dexonline')} <ExternalLink size={12} /></a></p>
  </article>;
}

function Live({ word, open }) {
  const [state, setState] = useState({ loading: true });
  useEffect(() => {
    let live = true;
    setState({ loading: true });
    lookup(word).then(r => live && setState({ r })).catch(() => live && setState({ error: true }));
    return () => { live = false; };
  }, [word]);
  if (state.loading) return <div className="et-wait"><Loader2 className="et-spin" size={20} /> {tr('Caut cuvântul în Wiktionary…')}</div>;
  const r = state.r;
  if (!r) return <div className="et-wait">{tr('N-am găsit cuvântul')} „{word}”. <a href={`https://dexonline.ro/definitie/${encodeURIComponent(word)}`} target="_blank" rel="noopener noreferrer">{tr('Încearcă pe dexonline')} <ExternalLink size={12} /></a></div>;
  const stages = [...r.chain.map(c => ({ l: c.code ? langName(c.code, en) : c.l, f: c.f, s: c.s })), { l: en ? 'Romanian' : 'română', f: word }];
  const root = r.chain[0];
  const ety = en ? (r.etyEn || r.etyRo) : (r.etyRo || r.etyEn);
  return <article className="et-result" style={{ '--o': '#7ad0c8' }}>
    <header className="et-head">
      <span className="et-badge">{tr('Căutare live în Wiktionary')}</span>
      <h2>{word}</h2>
      {r.def && <p>{r.def}</p>}
    </header>
    <div className="et-grid">
      <div className="et-col">
        <h3 className="et-h"><BookOpen size={15} /> {tr('Drumul cuvântului')}</h3>
        {r.chain.length ? <Chain stages={stages} /> : null}
        {ety && <aside className="et-note"><Sparkles size={15} /><p><Runs runs={ety} /></p></aside>}
        {!en && r.etyEn && r.etyRo && <details className="et-more"><summary>{tr('Etimologia din Wiktionary englez')}</summary><p><Runs runs={r.etyEn} /></p></details>}
        <Cousins cog={r.cog} />
      </div>
      <div className="et-col">
        <h3 className="et-h">{tr('Familia cuvântului')}</h3>
        {r.words.length || r.cog.length
          ? <>
            <FamilyGraph root={root ? root.f : word} rootLang={root ? (root.code ? langName(root.code, en) : root.l) : (en ? 'Romanian' : 'română')}
              head={word} words={r.words} cog={r.cog} current={word} open={open} />
            <Legend />
            <WordList words={r.words} current={word} open={open} />
          </>
          : <p className="et-empty">{tr('Wiktionary nu listează încă alte cuvinte din această familie.')}</p>}
      </div>
    </div>
    <p className="et-src">{tr('Surse:')} {r.sources.ro && <a href={`https://ro.wiktionary.org/wiki/${encodeURIComponent(word)}`} target="_blank" rel="noopener noreferrer">Wikționar</a>}
      {r.sources.ro && r.sources.en && ', '}{r.sources.en && <a href={`https://en.wiktionary.org/wiki/${encodeURIComponent(word)}#Romanian`} target="_blank" rel="noopener noreferrer">Wiktionary</a>}
      {r.sources.latin && <>, <a href={`https://en.wiktionary.org/wiki/${encodeURIComponent(r.sources.latin.normalize('NFD').replace(/[\u0304\u0306]/g, ''))}#Latin`} target="_blank" rel="noopener noreferrer">{r.sources.latin}</a></>}
      {' '}(CC BY-SA 4.0). {tr('Textul e preluat automat și poate conține greșeli.')} <a href={`https://dexonline.ro/definitie/${encodeURIComponent(word)}`} target="_blank" rel="noopener noreferrer">{tr('Verifică pe dexonline')} <ExternalLink size={12} /></a></p>
  </article>;
}

function Landing({ open }) {
  const daily = families[Math.floor(Date.now() / 864e5) % families.length];
  return <div className="et-landing">
    <button className="et-daily" onClick={() => open(daily.head)} style={{ '--o': origins[daily.origin].color }}>
      <small>{tr('CUVÂNTUL ZILEI')}</small>
      <b>{daily.head}</b>
      <span>{daily.chain.map(s => s.f).filter(f => f !== '—').join(' → ')}</span>
      <p>{daily.note}</p>
    </button>
    <h2 className="et-h2">{tr('Harta originilor')}</h2>
    <p className="et-lead">{tr('Fiecare cuvânt românesc a ajuns la noi pe un drum anume. Alege unul ca să-i vezi strămoșii și rudele.')}</p>
    <div className="et-origins">
      {Object.entries(origins).map(([key, o]) => {
        const list = families.filter(f => f.origin === key);
        if (!list.length) return null;
        return <section key={key} style={{ '--o': o.color }}>
          <h3>{tr(o.label)} <small>{list.length}</small></h3>
          <div>{list.map(f => <button key={f.id} onClick={() => open(f.head)}>
            {f.head}<em>{f.words.length}</em>
          </button>)}</div>
        </section>;
      })}
    </div>
  </div>;
}

export default function Etimologie({ back }) {
  const [word, setWord] = useState(wordFromUrl);
  const [query, setQuery] = useState('');
  const [focus, setFocus] = useState(false);
  const top = useRef(null);

  useEffect(() => {
    const pop = () => setWord(wordFromUrl());
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const name = pages.etimologie[1];
    document.title = (word ? word + ' · ' : '') + name + ' · Kino Loy';
  }, [word]);

  const open = w => {
    const clean = w.trim().replace(/^a\s+/i, '');
    if (!clean) return;
    const path = basePath() + '/' + encodeURIComponent(clean);
    if (window.location.pathname !== path) window.history.pushState({}, '', path);
    setWord(clean); setQuery(''); setFocus(false);
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const home = () => { window.history.pushState({}, '', basePath()); setWord(null); };

  const suggestions = useMemo(() => {
    const q = fold(query);
    if (!q) return [];
    return allWords.filter(x => fold(x.w).startsWith(q)).slice(0, 8)
      .concat(allWords.filter(x => !fold(x.w).startsWith(q) && fold(x.w).includes(q)).slice(0, 4));
  }, [query]);

  const hit = word && index.get(fold(word));
  return <div className="et-page" ref={top}>
    <div className="et-top">
      <button className="et-back" onClick={word ? home : back}><ArrowLeft size={16} /> {word ? tr('Toate cuvintele') : 'Kino Loy'}</button>
      <form className="et-search" role="search" onSubmit={e => { e.preventDefault(); open(suggestions[0] && fold(suggestions[0].w) === fold(query) ? suggestions[0].w : query); }}>
        <Search size={17} />
        <input value={query} onChange={e => setQuery(e.target.value)} onFocus={() => setFocus(true)}
          onBlur={() => setTimeout(() => setFocus(false), 150)}
          placeholder={tr('Scrie un cuvânt: cal, inimă, muncă, fereastră…')} aria-label={tr('Caută un cuvânt')} />
        <button type="submit">{tr('Caută')}</button>
        {focus && query && <ul className="et-suggest">
          {suggestions.map(s => <li key={s.w}><button type="button" onMouseDown={() => open(s.w)}>
            <b>{s.w}</b>{fold(s.w) !== fold(s.fam.head) && <small>{tr('familia')} {s.fam.head}</small>}
          </button></li>)}
          <li><button type="button" className="et-live" onMouseDown={() => open(query)}>
            <Globe2 size={14} /> {tr('Caută')} „{query}” {tr('în Wiktionary')}
          </button></li>
        </ul>}
      </form>
    </div>
    <header className={'et-title' + (word ? ' et-compact' : '')}>
      <small>{tr('DICȚIONAR ETIMOLOGIC ILUSTRAT')}</small>
      <h1>{tr('De unde vin cuvintele')}</h1>
      {!word && <p>{tr('Istoria cuvintelor românești: din ce limbă au venit, cum li s-a schimbat sensul și cu ce alte cuvinte sunt rude.')} {families.length} {tr('familii scrise de mână și orice alt cuvânt căutat live în Wiktionary.')}</p>}
    </header>
    {!word && <Landing open={open} />}
    {word && hit && <Curated key={word} fam={hit.fam} word={hit.w} open={open} />}
    {word && !hit && <Live key={word} word={word} open={open} />}
  </div>;
}
