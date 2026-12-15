import React, { useRef, useState } from 'react'
import { ArrowLeft, Sailboat, Compass, Users, Globe2, Layers, Maximize2, X, ChevronDown, ArrowUpRight } from 'lucide-react'
import landmarks from '../data/repere.json'
import './maritime.css'

const filters = [
  ['Toate', Layers], ['Nave', Sailboat], ['Instrumente', Compass],
  ['Navigatori', Users], ['Influențe culturale', Globe2],
]
const entries = [...landmarks].sort((a,b) => a.yearSort - b.yearSort)

// A corrected WebP can keep its filename. Leave embedded offline images untouched.
function plateUrl(path) {
  return path?.startsWith('/') && typeof __BUILD_ID__ !== 'undefined'
    ? `${path}?v=${__BUILD_ID__}`
    : path
}

function Plate({ media, id }) {
  const dialog = useRef(null)
  const [model, setModel] = useState(false)
  const { alt, aspectRatio, caption, artStyle, modelAlt, modelCaption } = media
  const src = plateUrl(media.src)
  const modelSrc = plateUrl(media.modelSrc)
  const switcher = modelSrc && <div className="sea-switch" role="group" aria-label="Tipul imaginii">
    <button type="button" aria-pressed={!model} onClick={() => setModel(false)}>Planșă</button>
    <button type="button" aria-pressed={model} onClick={() => setModel(true)}>Navomodel</button>
  </div>
  const images = modelSrc && <span className="sea-pair">
    <img src={src} alt={model ? '' : alt} aria-hidden={model} loading="lazy"/>
    <img src={modelSrc} alt={model ? modelAlt : ''} aria-hidden={!model} loading="lazy"/>
  </span>
  const legend = modelSrc ? <span className="sea-legends">
    <span aria-hidden={model}>{caption}</span>
    <span aria-hidden={!model}>{modelCaption}</span>
  </span> : caption
  return <figure data-style={artStyle}>
    {switcher}
    <button className="sea-zoom" onClick={() => dialog.current.showModal()} aria-haspopup="dialog">
      {images || <img src={src} alt={alt} loading="lazy" style={{ aspectRatio: aspectRatio.replace(':', '/') }} />}
      <span className="sea-enlarge"><Maximize2 size={15}/>{model ? 'Mărește navomodelul' : 'Mărește planșa'}</span>
    </button>
    <figcaption>{legend}</figcaption>
    <dialog ref={dialog} aria-labelledby={id+'-caption'}
      onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <div>
        <button className="sea-close" aria-label="Închide imaginea" onClick={() => dialog.current.close()}><X size={21}/></button>
        {switcher}
        {images || <img src={src} alt={alt} loading="lazy"/>}
        <p id={id+'-caption'}>{legend}</p>
      </div>
    </dialog>
  </figure>
}

function Story({ entry }) {
  const { id, period, category, region, title, summary, problem, mechanics, impact, artifact, media } = entry
  return <article id={id}>
    <div className="sea-date">{period}</div>
    <div className="sea-story">
      <div className="sea-intro">
        <section>
          <small>{category} · {region}</small>
          <h2>{title}</h2>
          <p>{summary}</p>
        </section>
        <Plate media={media} id={id}/>
      </div>
      <details>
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

export default function Maritime({back}) {
  const [filter,setFilter] = useState('Toate')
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
