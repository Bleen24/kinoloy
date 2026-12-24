import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import { language, tr } from '../i18n'
import './maritime.css'
import './trains.css'
import './stations.css'

function countsBy(entries, field) {
  const counts = new Map()
  for (const item of entries) {
    const values = Array.isArray(item[field]) ? item[field] : [item[field]]
    for (const value of values) counts.set(value, (counts.get(value) || 0) + 1)
  }
  return counts
}

function FilterRow({ label, field, options, entries, value, onChange, children = null }) {
  const counts = countsBy(entries, field)
  return <nav aria-label={label}>
    <span className="train-filter-label">{label}</span>
    <button aria-pressed={!value} onClick={() => onChange('')}>{tr('Toate')} ({entries.length})</button>
    {options.map(option => {
      const count = counts.get(option.id) || 0
      return <button key={option.id} aria-pressed={option.id === value} disabled={!count}
        onClick={() => onChange(option.id)}>{option.label} ({count})</button>
    })}
    {children}
  </nav>
}

// Stack both versions and both captions so switching never moves the controls.
function mediaViews(media, original, select, loading) {
  const image = <img src={media.src} alt={original ? '' : media.alt} width="1600" height="900"
    loading={loading} aria-hidden={original} />
  if (!media.originalSrc) return { image, caption: media.caption }
  return {
    image: <span className="sea-pair">
      {image}
      <img src={media.originalSrc} alt={original ? media.originalAlt : ''} width="1600" height="900"
        loading={original ? loading : 'lazy'} aria-hidden={!original} />
    </span>,
    caption: <span className="sea-legends" aria-live="polite">
      <span aria-hidden={original}>{media.caption}</span>
      <span aria-hidden={!original}>{media.originalCaption}</span>
    </span>,
    switcher: <div className="sea-switch" role="group" aria-label={tr('Tipul imaginii')}>
      <button aria-pressed={!original} onClick={() => select(false)}>{tr('Operă')}</button>
      <button aria-pressed={original} onClick={() => select(true)}>{media.originalLabel || tr('Fotografie originală')}</button>
    </div>
  }
}

function MiniatureCard({ item, first, open, collection, original, select }) {
  const { id, title, media, specs } = item
  const { tags, kicker, fields, Story } = collection
  const [playing, setPlaying] = useState(false)
  const picture = mediaViews(media, original, select, first ? 'eager' : 'lazy')
  // The film plays in the card with the browser's own controls and stays out of the picture gallery.
  const switcher = media.videoSrc ? <div className="sea-switch" role="group" aria-label={tr('Tipul imaginii')}>
    <button aria-pressed={!playing} onClick={() => setPlaying(false)}>{collection.pictureLabel}</button>
    <button aria-pressed={playing} onClick={() => setPlaying(true)}>{tr('Video')}</button>
  </div> : picture.switcher
  return <article id={id} aria-labelledby={id + '-title'}>
    <figure>
      {playing ? <video className="sea-video" src={media.videoSrc} poster={media.videoPoster}
        aria-label={media.videoAlt} controls playsInline preload="none" /> : <button className="sea-zoom" onClick={open} aria-haspopup="dialog">
        {picture.image}
        {!original && <span className="station-tags">{tags(item)}</span>}
      </button>}
      <figcaption>
        {switcher}
        {playing ? media.videoCaption : picture.caption}
        {!playing && <button onClick={open} aria-haspopup="dialog"><Maximize2 size={15} />{collection.enlarge || tr('Mărește diorama')}</button>}
      </figcaption>
      {playing && <p className="photo-disclaimer">
        <span>{tr('Randare 3D')}</span> {tr('Film realizat pe calculator, cu sunete generate artificial — nu este o filmare reală.')}
      </p>}
    </figure>
    <div className="station-copy">
      <small>{kicker(item)}</small>
      <h2 id={id + '-title'}>{title}</h2>
      <p className="station-subtitle">{item.subtitle}</p>
      <p>{item.summary}</p>
      {item.landmarks && <ul className="miniature-landmarks">
        {item.landmarks.map(name => <li key={name}>{name}</li>)}
      </ul>}
    </div>
    <div className="train-specs">
      <dl className="train-specs-grid" aria-label={tr('Specificații tehnice')}>
        {fields.map(([key, label]) => <div key={key} className="train-spec-cell">
          <dt>{label}</dt><dd>{specs[key]}</dd>
        </div>)}
      </dl>
      {specs.kinoloySectionHref && <a href={specs.kinoloySectionHref}>{specs.kinoloySectionLabel} →</a>}
    </div>
    <div className="sea-story"><Story item={item} /></div>
  </article>
}

function GalleryImage({ image, zoomed, setZoomed }) {
  const frame = useRef(null)
  useEffect(() => {
    if (!zoomed) return
    const el = frame.current
    el.scrollTo((el.scrollWidth - el.clientWidth) / 2, (el.scrollHeight - el.clientHeight) / 2)
  }, [zoomed])
  return <div className="station-frame" ref={frame}>
    <button className="station-zoom" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
      {image}
      {zoomed ? <ZoomOut /> : <ZoomIn />}
    </button>
  </div>
}

function Gallery({ entries, initial, onClose, previous, next, originals, setOriginal }) {
  const dialog = useRef(null)
  const [index, setIndex] = useState(entries.indexOf(initial))
  const [zoomed, setZoomed] = useState(false)
  const { id, title, media } = entries[index]
  const { image, caption, switcher } = mediaViews(media, !!originals[id], value => setOriginal(id, value), 'eager')
  const move = step => {
    if (entries.length < 2) return
    setZoomed(false)
    setIndex(current => (current + step + entries.length) % entries.length)
  }
  useEffect(() => { dialog.current.showModal() }, [])

  return <dialog ref={dialog} aria-labelledby="station-title" aria-describedby="station-caption"
    onClose={onClose} onClick={event => {
      if (event.target === event.currentTarget) dialog.current.close()
    }} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
    <div>
      <button className="sea-close" aria-label={tr('Închide imaginea')} onClick={() => dialog.current.close()}>
        <X size={21} />
      </button>
      <GalleryImage image={image} zoomed={zoomed} setZoomed={setZoomed} />
      <div className="station-legend" aria-live="polite">
        {entries.length > 1 && <div className="station-arrows">
          <button aria-label={previous} onClick={() => move(-1)}><ArrowLeft size={20} /></button>
          {index + 1} / {entries.length}
          <button aria-label={next} onClick={() => move(1)}><ArrowRight size={20} /></button>
        </div>}
        {switcher}
        <p id="station-caption"><strong id="station-title">{title}</strong>{caption}</p>
      </div>
    </div>
  </dialog>
}

// Resolve the paths in each content pack once, keeping the source JSON intact.
export function prepareCollection({ section, items }, imagePath) {
  const resolve = media => ({
    ...media, src: imagePath(media.src),
    originalSrc: media.originalSrc && imagePath(media.originalSrc),
    videoSrc: media.videoSrc && imagePath(media.videoSrc),
    videoPoster: media.videoPoster && imagePath(media.videoPoster)
  })
  const entries = items.map(item => ({ ...item, media: resolve(item.media) })).sort((a, b) => a.order - b.order)
  const hero = resolve(section.hero)
  const cover = entries.find(item => item.media.src === hero.src) || { title: section.title, media: hero }
  const categories = [...new Set([...section.categories, ...entries.map(item => item.category)])]
    .map(label => ({ id: label, label }))
  return { section, entries, hero, cover, categories }
}

export default function Miniatures({ back, collection }) {
  const { section, entries, hero, cover, categories, eyebrow, countLabel, previous, next, cities } = collection
  const [scope, setScope] = useState('')
  const [subject, setSubject] = useState('')
  const [category, setCategory] = useState('')
  const [city, setCity] = useState('')
  const [active, setActive] = useState(null)
  const [originals, setOriginals] = useState({})
  const setOriginal = (id, value) => setOriginals(current => ({ ...current, [id]: value }))
  const { SeriesHeader, subjectOptions } = collection
  const selectedSubject = subjectOptions?.find(option => option.id === subject)
  // Each count reflects the other filters, so switching within a row stays possible.
  const inScope = item => !scope || item.scope === scope
  const inCategory = item => !category || item.category === category
  const inCity = item => !city || item.city === city
  const bySubject = subject ? entries.filter(item => item.subjectIds?.includes(subject)) : entries
  const byCity = bySubject.filter(inCity)
  const scoped = byCity.filter(inScope)
  const visible = scoped.filter(inCategory)
  const cityEntries = cities && bySubject.filter(inScope).filter(inCategory)
  const cityCounts = cities && countsBy(cityEntries, 'city')
  const { title } = section
  const split = title.search(/ (?:în|in) /)

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target?.matches('.stations article')) target.scrollIntoView()
  }, [])

  return <main className="maritime trains stations" lang={language} data-collection={section.id}>
    <div className="logbook">
      <button onClick={back}><ArrowLeft size={17} /> Kino Loy</button>
      <header>
        <div>
          <small>{eyebrow} · {countLabel(entries.length)}</small>
          <h1>{split < 0 ? title : <>{title.slice(0, split)} <i>{title.slice(split + 1)}</i></>}</h1>
          <p>{section.subtitle}</p>
        </div>
        <figure>
          <button className="sea-zoom" aria-haspopup="dialog" onClick={() => {
            if (cover.media.originalSrc) setOriginal(cover.id, false)
            setActive(cover)
          }}>
            <img src={hero.src} alt={hero.alt} width="1600" height="900" loading="eager" />
          </button>
          <figcaption>{hero.caption}</figcaption>
        </figure>
      </header>
      <div className="train-filters">
        {subjectOptions?.length > 0 && <FilterRow label={tr('Nume')} field="subjectIds" options={subjectOptions}
          entries={entries.filter(inScope).filter(inCategory).filter(inCity)} value={subject} onChange={setSubject} />}
        {section.scopes && <FilterRow label={collection.scopeLabel || tr('Zonă')} field="scope" options={section.scopes}
          entries={byCity.filter(inCategory)} value={scope} onChange={setScope}>
          {cities?.length > 1 && <label className="miniature-city">
            <span className="train-filter-label">{tr('Localitate')}</span>
            <select value={city} onChange={event => setCity(event.target.value)}>
              <option value="">{tr('Toate')} ({cityEntries.length})</option>
              {cities.map(name => {
                const total = cityCounts.get(name) || 0
                return <option key={name} value={name} disabled={!total}>{name} ({total})</option>
              })}
            </select>
          </label>}
        </FilterRow>}
        <FilterRow label={tr('Categorii')} field="category" options={categories}
          entries={scoped} value={category} onChange={setCategory} />
      </div>
      <small className="train-status" role="status">
        {countLabel(visible.length)}{selectedSubject && ' · ' + selectedSubject.label} · {category || tr('Toate categoriile')}
      </small>
      {visible.map((item, index) => <React.Fragment key={item.id}>
        {SeriesHeader && item.photo && item.photo !== visible[index - 1]?.photo &&
          <SeriesHeader photo={item.photo} open={() => setActive(item.photo)} />}
        <MiniatureCard collection={collection} item={item}
          original={!!originals[item.id]} select={value => setOriginal(item.id, value)}
          first={index === 0} open={() => setActive(item)} />
      </React.Fragment>)}
      {active && <Gallery entries={visible.includes(active) ? visible : [active]}
        originals={originals} setOriginal={setOriginal}
        previous={previous} next={next} initial={active} onClose={() => setActive(null)} />}
      <footer>
        <button onClick={back}><ArrowLeft size={17} /> Kino Loy</button>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{tr('Sus ↑')}</button>
      </footer>
    </div>
  </main>
}
