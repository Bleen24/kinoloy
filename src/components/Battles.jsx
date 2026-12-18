import React, { useState } from 'react'
import { ArrowLeft, ArrowUpRight, ChevronDown, Layers } from 'lucide-react'
import battles from '../data/batalii.json'
import Plate from './Plate'
import './maritime.css'
import './battles.css'

const imagePath = path => '/batalii-navale/' + path.replace(/^\.\//, '')
const entries = [...battles].sort((a,b) => a.act.number - b.act.number || a.yearSort - b.yearSort)
const acts = [...new Map(entries.map(({ act }) => [act.number, act])).values()]
const numerals = ['I', 'II', 'III', 'IV']

function ShipInfo({ ship }) {
  return <aside className="ship-info">
    <small>{ship.role}</small>
    <h3>{ship.name}</h3>
    <p><strong>{ship.specs}</strong></p>
    <p>{ship.description}</p>
    <p><strong>Repere muzeale</strong> · {ship.museum}</p>
  </aside>
}

function Battle({ entry }) {
  const { id, period, theater, title, summary, belligerents, forces, context, tactics,
    impact, sources, media, ships = [] } = entry
  const views = [
    { label: 'Planșă', src: imagePath(media.src), alt: media.alt, caption: media.caption },
    { label: 'Hartă tactică', src: imagePath(media.mapSrc), alt: media.mapAlt, caption: media.mapCaption },
    ...(media.photoSrc ? [{
      label: media.photoLabel || 'Stil arhivă foto',
      src: imagePath(media.photoSrc),
      alt: media.photoAlt,
      caption: media.photoCaption,
      isReconstruction: true
    }] : []),
    ...ships.map(ship => ({
      label: 'Navomodel: ' + ship.name, src: imagePath(ship.modelSrc),
      alt: ship.modelAlt, caption: ship.modelCaption, ship
    }))
  ]

  return <article id={id}>
    <div className="sea-date">{period}</div>
    <div className="sea-story">
      <div className="sea-intro">
        <section>
          <small>{theater}</small>
          <h2>{title}</h2>
          <p>{summary}</p>
        </section>
        <Plate id={id} media={media} views={views}
          renderInfo={({ ship, isReconstruction }) => <>
            {isReconstruction && <p className="photo-disclaimer">
              <span>Reconstituire vizuală</span> Imagine generată în stil documentar — nu este o fotografie originală de arhivă.
            </p>}
            {ship && <ShipInfo ship={ship}/>}
          </>}/>
      </div>
      <details>
        <summary><span>Citește fișa completă</span><span>Închide fișa</span><ChevronDown size={18}/></summary>
        <div className="sea-file">
          <section>
            <h3>Contextul strategic</h3><p>{context}</p>
            <h3>Manevra tactică</h3><p>{tactics}</p>
            <h3>Impactul istoric</h3><p>{impact}</p>
          </section>
          <aside>
            <h3>Forțe</h3>
            <p><strong>{belligerents}</strong></p>
            <p>{forces}</p>
            <h3>Surse</h3>
            <a href={sources.url} target="_blank" rel="noopener noreferrer">
              {sources.label} <ArrowUpRight size={15}/>
            </a>
            {sources.relatedNavigatieId &&
              <a href={'/navigatie#' + sources.relatedNavigatieId}>Vezi nava în „Istoria navigației” →</a>}
          </aside>
        </div>
      </details>
    </div>
  </article>
}

export default function Battles({ back }) {
  const [filter, setFilter] = useState(null)
  const shown = entries.filter(entry => !filter || entry.act.number === filter)
  return <main className="maritime battles" lang="ro">
    <div className="logbook">
      <button onClick={back}><ArrowLeft size={17}/> Kino Loy</button>
      <header>
        <div>
          <small>Istorie maritimă · Atlas ilustrat</small>
          <h1>Mari Bătălii<br/><i>Navale</i></h1>
          <p>Cum a schimbat o strâmtoare soarta unei flote? De la Salamina până la dronele navale din Marea Neagră, urmărește confruntările pe hartă și descoperă navele care au luat parte la ele.</p>
        </div>
        <img src="/batalii-navale/images/hero-batalii-navale.webp" alt="Ilustrație panoramică a confruntărilor navale de-a lungul secolelor" fetchPriority="high"/>
      </header>
      <nav aria-label="Filtrează bătăliile după act">
        <button aria-pressed={!filter} onClick={() => setFilter(null)}><Layers size={16}/>Toate ({entries.length})</button>
        {acts.map(act => {
          const count = entries.filter(e => e.act.number === act.number).length
          return <button key={act.number} aria-pressed={filter === act.number}
            onClick={() => setFilter(act.number)}>Actul {numerals[act.number - 1]} ({count})</button>
        })}
      </nav>
      <small role="status">{shown.length} {shown.length === 1 ? 'bătălie' : 'bătălii'} · {filter ? 'Actul ' + numerals[filter - 1] : 'Toate actele'}</small>
      {acts.filter(act => !filter || act.number === filter).map(act =>
        <section key={act.number} aria-labelledby={act.slug}>
          <h2 className="act-heading" id={act.slug}>{act.title}</h2>
          {shown.filter(entry => entry.act.number === act.number).map(entry =>
            <Battle key={entry.id} entry={entry}/>)}
        </section>)}
      <footer><a href="/navigatie">Istoria navigației →</a>
        <button onClick={() => window.scrollTo(0,0)}>Sus ↑</button></footer>
    </div>
  </main>
}
