import { tr, language, localize } from '../i18n'
import { updateMetadata, pages } from '../seo'
import React, { useEffect, useState } from 'react'
import { ArrowLeft, Sailboat, Compass, Users, Globe2, Layers, ChevronDown, ArrowUpRight } from 'lucide-react'
import original from '../data/repere.json'
import translations from '../en/repere.json'
import Plate from './Plate'
import './maritime.css'

export const landmarks = localize(original, translations)

const filters = [
  [tr("Toate"), Layers], [tr("Nave"), Sailboat], [tr("Instrumente"), Compass],
  [tr("Navigatori"), Users], [tr("Influențe culturale"), Globe2],
]
const entries = [...landmarks].sort((a,b) => a.yearSort - b.yearSort)

function Story({ entry, standalone = false }) {
  const { id, period, category, region, title, summary, problem, mechanics, impact, artifact, media } = entry
  return <article id={id}>
    <div className="sea-date">{period}</div>
    <div className="sea-story">
      <div className="sea-intro">
        <section>
          <small>{category} · {region}</small>
          {standalone ? <h1 className="landmark-title">{title}</h1> :
            <h2><a href={pages.sea[0] + '/' + id}>{title}</a></h2>}
          <p>{summary}</p>
        </section>
        <Plate media={media} id={id}/>
      </div>
      <details open={standalone}>
        <summary><span>{tr("Citește fișa completă")}</span><span>{tr("Închide fișa")}</span><ChevronDown size={18}/></summary>
        <div className="sea-file">
          <section>
            <h3>{tr("Problema maritimă")}</h3><p>{problem}</p>
            <h3>{tr("Cum funcționa · Inginerie")}</h3><p>{mechanics}</p>
            <h3>{tr("Impactul")}</h3><p>{impact}</p>
          </section>
          <aside>
            <small>{tr("Fișa artefactului")}</small>
            <h3>{artifact.name}</h3>
            <p>{artifact.museum}</p>
            <p>{artifact.specs}</p>
            <a href={artifact.sourceUrl} target="_blank" rel="noopener noreferrer">
              {artifact.sourceLabel} <ArrowUpRight size={15}/>
            </a>
          </aside>
        </div>
      </details>
    </div>
  </article>
}

export function Landmark({ entry }) {
  return <main className="maritime" lang={language}>
    <div className="logbook">
      <a href={pages.sea[0] + '#' + entry.id}>{tr("← Istoria navigației")}</a>
      <Story entry={entry} standalone/>
    </div>
  </main>
}

export default function Maritime({back}) {
  const slug = typeof window !== 'undefined' && window.location.pathname.slice(pages.sea[0].length + 1).split('/')[0]
  const entry = entries.find(item => item.id === slug)
  useEffect(() => updateMetadata('sea', entry), [entry])
  const [filter,setFilter] = useState(tr("Toate"))
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target?.matches('.maritime article')) target.scrollIntoView()
  }, [])
  if (entry) return <Landmark entry={entry}/>
  const shown = entries.filter(entry => filter === tr("Toate") || entry.category === filter)
  return <main className="maritime" lang={language}>
    <div className="logbook">
      <button onClick={back}><ArrowLeft size={17}/> Kino Loy</button>
      <header>
        <div><small>{tr("Cronologie maritimă · Antichitate — 1995")}</small>
          <h1>{tr("Istoria")}<br/><i>{tr("navigației")}</i></h1>
          <p>{tr("Ce îi ținea pe marinari pe drumul bun când dispărea țărmul? Urmărește navele, oamenii și ideile care au trecut de la un port la altul.")}</p>
        </div>
        <img src="/navigatie/images/hero-navigatie.webp" alt={tr("Velier cu trei catarge pe mare la apus")} fetchpriority="high"/>
      </header>
      <nav aria-label={tr("Filtrează cronologia")}>{filters.map(([label,Icon]) =>
        <button key={label} aria-pressed={filter===label} onClick={()=>setFilter(label)}>
          <Icon size={16}/>{label}
        </button>
      )}</nav>
      <small role="status">{shown.length} {shown.length===1?tr("reper"):tr("repere")} {tr("· În ordine cronologică")}</small>
      {shown.map(entry => <Story key={entry.id} entry={entry}/>)}
      <footer><a href="https://www.modelism.ro/authors/cristian-craciunoiu/">{tr("Arhiva Modelism · Cristian Crăciunoiu ↗")}</a>
      <button onClick={()=>window.scrollTo(0,0)}>{tr("Sus ↑")}</button></footer>
    </div>
  </main>
}
