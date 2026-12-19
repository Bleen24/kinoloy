import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import { language, localize, tr } from '../i18n'
import original from '../data/gari.json'
import translations from '../en/gari.json'
import './maritime.css'
import './trains.css'
import './stations.css'

const { section, items } = localize(original, translations)
const stations = [...items].sort((a, b) => a.order - b.order)
const cover = stations.find(item => item.media.src === section.hero.src)
const imagePath = src => '/gari/' + src.replace(/^\.\//, '')
const categories = section.categories.map(label => ({ id: label, label }))
const stories = [['history', tr('Istoric')], ['architecture', tr('Arhitectură')], ['today', tr('Astăzi')]]
const fields = [
  ['line', tr('Linie')], ['inaugurated', tr('Inaugurare')], ['currentBuilding', tr('Clădirea actuală')],
  ['architecture', tr('Arhitectură')], ['traction', tr('Tracțiune')], ['trainInScene', tr('Tren în scenă')]
]

function FilterRow({ label, field, options, entries, value, onChange }) {
  const counts = new Map()
  for (const item of entries) counts.set(item[field], (counts.get(item[field]) || 0) + 1)
  return <nav aria-label={label}>
    <span className="train-filter-label">{label}</span>
    <button aria-pressed={!value} onClick={() => onChange('')}>{tr('Toate')} ({entries.length})</button>
    {options.map(option => {
      const count = counts.get(option.id) || 0
      return <button key={option.id} aria-pressed={option.id === value} disabled={!count}
        onClick={() => onChange(option.id)}>{option.label} ({count})</button>
    })}
  </nav>
}

function StationCard({ item, first, open }) {
  const { id, title, media, city, country, inaugurated, electrified, specs } = item
  return <article id={id} aria-labelledby={id + '-title'}>
    <figure>
      <button className="sea-zoom" onClick={open} aria-haspopup="dialog">
        <img src={imagePath(media.src)} alt={media.alt} width="1600" height="900"
          loading={first ? 'eager' : 'lazy'} />
        <span className="station-tags">
          <span>{city} · {inaugurated} · {country}</span>
          <span>{electrified ? tr('Electrificată') : tr('Neelectrificată')}</span>
        </span>
      </button>
      <figcaption>
        {media.caption}
        <button onClick={open} aria-haspopup="dialog"><Maximize2 size={15} />{tr('Mărește diorama')}</button>
      </figcaption>
    </figure>
    <div className="station-copy">
      <small>{item.category} · {item.region}</small>
      <h2 id={id + '-title'}>{title}</h2>
      <p className="station-subtitle">{item.subtitle}</p>
      <p>{item.summary}</p>
    </div>
    <div className="train-specs">
      <dl className="train-specs-grid" aria-label={tr('Specificații tehnice')}>
        {fields.map(([key, label]) => <div key={key} className="train-spec-cell">
          <dt>{label}</dt><dd>{specs[key]}</dd>
        </div>)}
      </dl>
    </div>
    <div className="sea-story">
      {stories.map(([key, label]) => <details key={key}>
        <summary>{label}<ChevronDown size={17} /></summary>
        <div className="train-accordion-body"><p>{item[key]}</p></div>
      </details>)}
    </div>
  </article>
}

function GalleryImage({ media }) {
  const [zoomed, setZoomed] = useState(false)
  const frame = useRef(null)
  useEffect(() => {
    if (!zoomed) return
    const el = frame.current
    el.scrollTo((el.scrollWidth - el.clientWidth) / 2, (el.scrollHeight - el.clientHeight) / 2)
  }, [zoomed])
  return <div className="station-frame" ref={frame}>
    <button className="station-zoom" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
      <img src={imagePath(media.src)} alt={media.alt} />
      {zoomed ? <ZoomOut /> : <ZoomIn />}
    </button>
  </div>
}

function Gallery({ entries, initial, onClose }) {
  const dialog = useRef(null)
  const [index, setIndex] = useState(entries.indexOf(initial))
  const { title, media } = entries[index]
  const move = step => setIndex(current => (current + step + entries.length) % entries.length)
  useEffect(() => { dialog.current.showModal() }, [])

  return <dialog ref={dialog} aria-labelledby="station-title" aria-describedby="station-caption"
    onClose={onClose} onClick={event => {
      if (event.target === event.currentTarget) dialog.current.close()
    }} onKeyDown={event => {
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }}>
    <div>
      <button className="sea-close" aria-label={tr('Închide imaginea')} onClick={() => dialog.current.close()}>
        <X size={21} />
      </button>
      <GalleryImage key={media.src} media={media} />
      <div className="station-legend" aria-live="polite">
        {entries.length > 1 && <div className="station-arrows">
          <button aria-label={tr('Gara precedentă')} onClick={() => move(-1)}><ArrowLeft size={20} /></button>
          {index + 1} / {entries.length}
          <button aria-label={tr('Gara următoare')} onClick={() => move(1)}><ArrowRight size={20} /></button>
        </div>}
        <p id="station-caption"><strong id="station-title">{title}</strong>{media.caption}</p>
      </div>
    </div>
  </dialog>
}

export default function Stations({ back }) {
  const [scope, setScope] = useState('')
  const [category, setCategory] = useState('')
  const [active, setActive] = useState(null)
  const inScope = stations.filter(item => !scope || item.scope === scope)
  const inCategory = item => !category || item.category === category
  const visible = inScope.filter(inCategory)
  const { hero, title } = section
  const split = title.search(/ (?:în|in) /)

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target?.matches('.stations article')) target.scrollIntoView()
  }, [])

  return <main className="maritime trains stations" lang={language}>
    <div className="logbook">
      <button onClick={back}><ArrowLeft size={17} /> Kino Loy</button>
      <header>
        <div>
          <small>{tr('Arhitectură feroviară')} · 2026 · {items.length} {items.length === 1 ? tr('gară') : tr('gări')}</small>
          <h1>{split < 0 ? title : <>{title.slice(0, split)} <i>{title.slice(split + 1)}</i></>}</h1>
          <p>{section.subtitle}</p>
        </div>
        <figure>
          <button className="sea-zoom" aria-haspopup="dialog" onClick={() => setActive(cover)}>
            <img src={imagePath(hero.src)} alt={hero.alt} width="1600" height="900" loading="eager" />
          </button>
          <figcaption>{hero.caption}</figcaption>
        </figure>
      </header>
      <div className="train-filters">
        <FilterRow label={tr('Zonă')} field="scope" options={section.scopes}
          entries={stations.filter(inCategory)} value={scope} onChange={setScope} />
        <FilterRow label={tr('Categorii')} field="category" options={categories}
          entries={inScope} value={category} onChange={setCategory} />
      </div>
      <small className="train-status" role="status">
        {visible.length} {visible.length === 1 ? tr('gară') : tr('gări')} · {category || tr('Toate categoriile')}
      </small>
      {visible.map((item, index) => <StationCard key={item.id} item={item}
        first={index === 0} open={() => setActive(item)} />)}
      {active && <Gallery entries={visible.includes(active) ? visible : [active]}
        initial={active} onClose={() => setActive(null)} />}
      <footer>
        <button onClick={back}><ArrowLeft size={17} /> Kino Loy</button>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{tr('Sus ↑')}</button>
      </footer>
    </div>
  </main>
}
