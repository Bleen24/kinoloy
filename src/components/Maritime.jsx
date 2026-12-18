import { updateMetadata } from '../seo'
import React, { useEffect, useState } from 'react'
import { ArrowLeft, Sailboat, Compass, Users, Globe2, Layers, ChevronDown, ArrowUpRight } from 'lucide-react'
import landmarks from '../data/repere.json'
import Plate from './Plate'
import './maritime.css'

const filters = [
  ['Toate', Layers], ['Nave', Sailboat], ['Instrumente', Compass],
  ['Navigatori', Users], ['Influențe culturale', Globe2],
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
            <h2><a href={'/navigatie/' + id}>{title}</a></h2>}
          <p>{summary}</p>
        </section>
        <Plate media={media} id={id}/>
      </div>
      <details open={standalone}>
        <summary><span>Citește fișa completă</span><span>Închide fișa</span><ChevronDown size={18}/></summary>
        <div className="sea-file">
          <section>
            <h3>Problema maritimă</h3><p>{problem}</p>
            <h3>Cum funcționa · Inginerie</h3><p>{mechanics}</p>
            <h3>Impactul</h3><p>{impact}</p>
          </section>
          <aside>
            <small>Fișa artefactului</small>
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
  return <main className="maritime" lang="ro">
    <div className="logbook">
      <a href={'/navigatie#' + entry.id}>← Istoria navigației</a>
      <Story entry={entry} standalone/>
    </div>
  </main>
}

export default function Maritime({back}) {
  const slug = typeof window !== 'undefined' && window.location.pathname.split('/')[2]
  const entry = entries.find(item => item.id === slug)
  useEffect(() => updateMetadata('sea', entry), [entry])
  const [filter,setFilter] = useState('Toate')
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target?.matches('.maritime article')) target.scrollIntoView()
  }, [])
  if (entry) return <Landmark entry={entry}/>
  const shown = entries.filter(entry => filter === 'Toate' || entry.category === filter)
  return <main className="maritime" lang="ro">
    <div className="logbook">
      <button onClick={back}><ArrowLeft size={17}/> Kino Loy</button>
      <header>
        <div><small>Cronologie maritimă · Antichitate — 1995</small>
          <h1>Istoria<br/><i>navigației</i></h1>
          <p>Ce îi ținea pe marinari pe drumul bun când dispărea țărmul? Urmărește navele, oamenii și ideile care au trecut de la un port la altul.</p>
        </div>
        <img src="/navigatie/images/hero-navigatie.webp" alt="Velier cu trei catarge pe mare la apus" fetchPriority="high"/>
      </header>
      <nav aria-label="Filtrează cronologia">{filters.map(([label,Icon]) =>
        <button key={label} aria-pressed={filter===label} onClick={()=>setFilter(label)}>
          <Icon size={16}/>{label}
        </button>
      )}</nav>
      <small role="status">{shown.length} {shown.length===1?'reper':'repere'} · În ordine cronologică</small>
      {shown.map(entry => <Story key={entry.id} entry={entry}/>)}
      <footer><a href="https://www.modelism.ro/authors/cristian-craciunoiu/">Arhiva Modelism · Cristian Crăciunoiu ↗</a>
      <button onClick={()=>window.scrollTo(0,0)}>Sus ↑</button></footer>
    </div>
  </main>
}
