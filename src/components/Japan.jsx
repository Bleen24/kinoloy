import { tr, language, localize } from '../i18n'
import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowUpRight, ChevronDown } from 'lucide-react'
import original from '../data/japonia/repere.json'
import translations from '../en/japonia.json'
import Plate from './Plate'
import './maritime.css'
import './japan.css'

const data = localize(original, translations)

const filters = [tr("Toate"), tr("Bătălii & Războaie"), tr("Putere & Instituții"), tr("Arme, Castele & Tehnică"), tr("Lideri & Cultură")]
const imagePath = path => path && '/japonia/' + path.replace(/^\.\//, '')
const entries = [...data].sort((a,b) => a.act.number - b.act.number || a.yearSort - b.yearSort)
const acts = ['I','II','III','IV','V'].map((roman,i) => {
  const act = entries.find(entry => entry.act.number === i+1)?.act
  return { number:i+1, title:act?.title || tr("Actul") + " " + roman, available:!!act }
})
const groups = filters.map((label,i) => i ? entries.filter(e => e.category === label) : entries)

function Kamon({ clan }) {
  return <span className="jp-clan" title={clan.name}>
    <svg viewBox="-20 -20 40 40" width="32" height="32" aria-hidden="true" fill="currentColor">
      <circle r="19" fill="none" stroke="currentColor"/>
      {clan.kamon === 'maru-ni-jumonji' &&
        <path d="M-3 -18H3V-3H18V3H3V18H-3V3H-18V-3H-3Z"/>}
      {clan.kamon === 'kikka-mon' && <>
        {Array.from({ length:16 }, (_,i) =>
          <path key={i} transform={`rotate(${i * 22.5})`}
            d="M0 -4C-1.6 -8 -4.4 -17 0 -17S1.6 -8 0 -4Z"/>)}
        <circle r="3.5"/>
      </>}
      {clan.kamon === 'oda-mokko' && <>
        {[0,72,144,216,288].map(angle =>
          <path key={angle} transform={`rotate(${angle})`} fillRule="evenodd"
            d="M0 -3C-9 -6 -10 -16 0 -16S9 -6 0 -3ZM0 -6Q-8 -14 0 -14T0 -6Z"/>)}
        <circle r="2.5"/>
      </>}
      {clan.kamon === 'go-shichi-no-kiri' && <>
        {[-9,0,9].map(x => <g key={x} transform={`translate(${x} ${x ? 4 : 0})`}>
          <path d="M0 1V-13" stroke="currentColor" strokeWidth="1.5"/>
          <ellipse cy="-14" rx="1.6" ry="2.6"/>
          {[...Array(x ? 2 : 3)].map((_,i) =>
            <path key={i} transform={`translate(0 ${4*i})`} d="M0 -8Q-4 -8 -4 -12Q-1 -12 0 -8Q1 -12 4 -12Q4 -8 0 -8"/>)}
        </g>)}
        <path d="M0 16Q-12 6 0 -3Q12 6 0 16M-4 14Q-14 14 -16 3Q-7 0 -4 14M4 14Q14 14 16 3Q7 0 4 14"/>
      </>}
      {clan.kamon === 'agehacho' && <>
        <ellipse rx="1.4" ry="8"/>
        {[-1,1].map(side => <g key={side} transform={`scale(${side} 1)`}>
          <path d="M2 1Q4 -11 13 -11Q20 2 2 1M2 3Q13 0 12 7Q11 10 8 10L6 15Q1 11 2 3"/>
          <path d="M0 -6Q1 -12 5 -14" fill="none" stroke="currentColor" strokeWidth="1.3"/>
          <path d="M5 -1L12 -7M5 5L8 7" stroke="ivory" strokeWidth="1.4"/>
        </g>)}
      </>}
      {clan.kamon === 'chigai-takanoha' && [-45,45].map(angle =>
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 -17C-6 -13 -6 5 -4 9L0 12L4 9C6 5 6 -13 0 -17Z" stroke="ivory"/>
          <path d="M0 -14V12M-4 -9L0 -5L4 -9M-5 -3L0 1L5 -3M-5 3L0 7L5 3"
            fill="none" stroke="ivory" strokeWidth="1.2"/>
          <path d="M0 11V16" stroke="currentColor" strokeWidth="2"/>
        </g>)}
      {clan.kamon === 'mitsuba-aoi' && [0,120,240].map(angle =>
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 -1C-18 -9 -6 -20 0 -14C6 -20 18 -9 0 -1Z"/>
          <path d="M0 -2V-14M-5 -11L0 -7L5 -11" fill="none" stroke="ivory" strokeWidth="1.2"/>
        </g>)}
      {['futatsu-hikiryo','maru-ni-tate-hikiryo'].includes(clan.kamon) &&
        <path transform={clan.kamon === 'futatsu-hikiryo' ? undefined : 'rotate(90)'}
          d="M-16 -9H16L18 -3H-18ZM-18 3H18L16 9H-16Z"/>}
      {clan.kamon === 'takeda-bishi' &&
        <path d="M0 -13L7 -7L0 -1L-7 -7ZM-9 -6L-2 0L-9 6L-16 0ZM9 -6L16 0L9 6L2 0ZM0 1L7 7L0 13L-7 7Z"/>}
      {clan.kamon === 'mitsu-uroko' && <path d="M0 -15L-7 0H7ZM-7 0L-14 12H0ZM7 0L0 12H14Z"/>}
      {clan.kamon === 'sasa-rindo' && [0,120,240].map(angle =>
        <g key={angle} transform={'rotate('+angle+')'}>
          <path d="M0 -1Q-7 -9 -5 -14L-2 -12L0 -17L2 -12L5 -14Q7 -9 0 -1M2 0Q10 -8 16 -6Q11 0 2 0M2 1Q11 0 14 7Q6 6 2 1"/>
          <path d="M0 -3V-11" stroke="ivory"/>
        </g>)}
    </svg>{clan.holder}
  </span>
}

function Locator({ shown }) {
  const [active,setActive] = useState(shown[0])
  const ref = useRef(null)
  useEffect(() => {
    const cards = shown.map(e => document.getElementById(e.id))
    const update = () => {
      if (!ref.current.offsetWidth) return
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      const index = atEnd ? cards.length - 1 :
        cards.findLastIndex(card => card.getBoundingClientRect().top <= window.innerHeight * .48)
      setActive(shown[Math.max(index,0)])
    }
    const observer = new ResizeObserver(update)
    cards.forEach(card => observer.observe(card))
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll',update)
      window.removeEventListener('resize',update)
    }
  },[shown])
  const { name, lat, lng } = active.powerCenter
  return <aside ref={ref} className="jp-map">
    <small>{tr("Centrul acțiunii")}</small>
    <svg viewBox="0 0 190 200" aria-label={tr("Japonia ·") + " " + name} role="img">
      <g fill="#283d57" stroke="#283d57" strokeLinejoin="round" strokeWidth="2">
        <path d="M31 180L30 184L29 187L31 185Z M23 187L25 186L26 188L24 189Z"/>
        <path d="M134 7L142 20 155 29 166 32 173 25 170 36 178 38 160 42 152 51 142 44 135 41 130 47 124 44 122 50 129 54 122 55 119 48 124 39 121 32 132 35 135 24Z"/>
        <path d="M121 60L126 62 126 58 132 57 131 65 136 74 134 87 130 93 131 105 127 111 126 120 119 124 118 117 121 115 118 113 115 130 112 127 112 121 108 124 106 129 103 126 99 133 91 134 89 128 85 134 80 135 83 140 76 147 70 141 72 133 66 137 60 133 52 136 43 139 30 144 32 138 43 132 53 124 67 124 73 127 80 121 84 112 83 106 88 104 86 113 92 113 99 106 108 103 117 93 120 82 118 76 122 74Z"/>
        <path d="M43 149L53 142 58 144 63 139 69 143 63 151 58 149 53 152 49 159Z M15 149L20 152 24 145 32 147 37 154 33 155 36 161 30 169 28 178 25 172 21 178 19 168 24 161 22 154 17 158Z"/>
      </g>
      <g style={{transform:'translate('+((lng-128)*10)+'px,'+((46-lat)*12)+'px)'}} fill="#c33d23">
        <circle r="13" opacity=".22"/><circle r="5" stroke="white" strokeWidth="2"/>
      </g>
    </svg>
    <b>{name}</b>
    <span>{active.period}</span>
  </aside>
}

function Landmark({ entry }) {
  const { id, period, region, category, clan, title, summary, artifact, media } = entry
  const sections = [
    ['Context',entry.context], [tr("Mecanism / Strategie"),entry.mechanics], [tr("Impact"),entry.impact],
    [tr("Artefact & Sursă"),<div>
      <h3>{artifact.name}</h3><p>{artifact.museum}</p><p>{artifact.specs}</p>
      <a href={artifact.sourceUrl} target="_blank" rel="noopener noreferrer">{artifact.sourceLabel} <ArrowUpRight size={14}/></a>
    </div>]
  ]
  return <article id={id}>
    <div className="sea-story">
      <div className="sea-intro">
        <section>
          <div className="jp-meta"><span>{period}</span><Kamon clan={clan}/></div>
          <small>{category} · {region}</small>
          <h2>{title}</h2><p>{summary}</p>
        </section>
        <Plate id={id} alternative={tr("Artefact")} media={{...media, src:imagePath(media.src),
          modelSrc:imagePath(media.artefactSrc), modelCaption:media.artefactCaption, modelAlt:media.artefactAlt}}/>
      </div>
      {sections.map(([label,body]) => <details key={label}>
        <summary>{label}<ChevronDown size={17}/></summary>
        <div className="jp-body">{typeof body === 'string' ? <p>{body}</p> : body}</div>
      </details>)}
    </div>
  </article>
}

export default function Japan({ back }) {
  const [filter,setFilter] = useState(0)
  const shown = groups[filter]
  return <main className="maritime japan" lang={language}>
    <div className="logbook">
      <button onClick={back}><ArrowLeft size={17}/> Kino Loy</button>
      <header>
        <div><small>{tr("Cronologie în cinci acte · 1180–1877")}</small>
          <h1>{tr("Istoria")} <i>{tr("Japoniei")}</i></h1>
          <p>{tr("De la Genpei la Restaurația Meiji")}</p>
        </div>
        <img src="/japonia/images/hero-japonia.webp" alt={tr("Alai de samurai la poalele unui castel, cu muntele Fuji în depărtare")} fetchpriority="high"/>
      </header>
      <nav aria-label={tr("Filtrează cronologia")}>{filters.map((label,i) =>
        <button key={label} aria-pressed={i===filter} onClick={()=>setFilter(i)}>{label} <b>{groups[i].length}</b></button>
      )}</nav>
      <small role="status">{shown.length} {shown.length===1?tr("reper"):tr("repere")} · {filters[filter]}</small>
      {!shown.length && <p>{tr("Nu există încă repere în această categorie.")} <button onClick={()=>setFilter(0)}>{tr("Vezi toate reperele")}</button></p>}
      <div className="jp-timeline">
        <div>{acts.map(act => {
          const cards = shown.filter(e => e.act.number === act.number)
          if (!cards.length && filter) return null
          return <section key={act.number} className={act.available ? 'jp-published' : undefined}>
            <h2 className="jp-act">{act.title}{!act.available && <small>{tr("În pregătire")}</small>}</h2>
            {cards.map(entry => <Landmark key={entry.id} entry={entry}/>)}
          </section>
        })}</div>
        {!!shown.length && <Locator key={filter} shown={shown}/>}
      </div>
      <footer><button onClick={back}>← Kino Loy</button><button onClick={()=>window.scrollTo(0,0)}>{tr("Sus ↑")}</button></footer>
    </div>
  </main>
}
