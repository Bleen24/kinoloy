import React from 'react'
import { Camera, ChevronDown } from 'lucide-react'
import { localize, tr } from '../i18n'
import Miniatures, { prepareCollection } from './Miniatures'
import original from '../data/pisici.json'
import translations from '../en/pisici.json'
import './cats.css'

function PhotoSeries({ photo, open }) {
  return <section className="cat-models" aria-label={photo.title}>
    <button className="cat-reference" aria-haspopup="dialog" onClick={open}>
      <img src={photo.media.src} alt={photo.media.alt} width="1600" height="900" loading="lazy" />
      <span><Camera size={15} />{tr('Fotografie originală')}</span>
    </button>
    <div className="cat-models-heading">
      <h2>{photo.title}</h2>
      {photo.subjects.length > 0 && <details>
        <summary>{tr('În fotografie')} · {photo.subjects.map(s => s.name).join(' & ')} <ChevronDown size={16} /></summary>
        <div className="cat-portraits">
          {photo.subjects.map(subject => <section key={subject.id}>
            <h3>{subject.name} <small>{subject.position}</small></h3>
            <p>{subject.coat}</p>
            <p>{subject.note}</p>
          </section>)}
        </div>
      </details>}
    </div>
  </section>
}

function MuseumLabel({ item }) {
  return <details>
    <summary>{tr('Etichetă de muzeu')}<ChevronDown size={17} /></summary>
    <div className="train-accordion-body cat-label">
      <section><h3>{tr('Tradiția artistică')}</h3><p>{item.artContext}</p></section>
      <section><h3>{tr('Tehnică & materiale')}</h3><p>{item.technique}</p></section>
      <aside className="train-artifact"><h3>{tr('Nota curatorului')}</h3><p>{item.curatorNote}</p></aside>
    </div>
  </details>
}

const imagePath = src => src.replace(/^\.\/images\//, '/img/pisici/')
const nameOrder = ['Samantha', 'Chira', 'Luminița', 'Pascu', 'Păuna', 'Petruț']
const rank = name => nameOrder.includes(name) ? nameOrder.indexOf(name) : nameOrder.length

export function prepareCats({ section, items }) {
  const photos = new Map(section.referencePhotos.map(ref => [ref.id, {
    id: ref.id, title: ref.label, media: { ...ref, src: imagePath(ref.src) },
    subjects: (ref.subjectIds || []).map(id => section.subjects.find(s => s.id === id)).filter(Boolean)
  }]))
  const series = items.map(item => {
    const photo = photos.get(item.specs.referencePhoto)
    if (!photo) return item
    const { src, alt, caption } = photo.media
    return {
      ...item, photo, scope: photo.id, subjectIds: photo.subjects.map(s => s.id),
      media: { ...item.media, originalSrc: src, originalAlt: alt, originalCaption: caption }
    }
  })
  const scopes = section.referencePhotos.length > 1 ? section.referencePhotos : undefined
  // The filter follows the editorial order, independent of positions in a photograph.
  const represented = new Set(series.flatMap(item => item.subjectIds || []))
  const subjectOptions = section.subjects
    .filter(subject => represented.has(subject.id))
    .map(({ id, name }) => ({ id, label: name }))
    .sort((a, b) => rank(a.label) - rank(b.label))
  return {
    ...prepareCollection({ section: { ...section, scopes }, items: series }, imagePath),
    subjectOptions
  }
}

const collection = {
  ...prepareCats(localize(original, translations)),
  scopeLabel: tr('Fotografii'),
  eyebrow: tr('Galerie de artă'),
  countLabel: n => n + ' ' + (n === 1 ? tr('lucrare') : tr('lucrări')),
  previous: tr('Lucrarea precedentă'),
  next: tr('Lucrarea următoare'),
  enlarge: tr('Mărește lucrarea'),
  tags: item => <><span>{item.styleTag}</span><span>{item.era}</span></>,
  kicker: item => item.origin,
  fields: [
    ['tradition', tr('Tradiție')], ['era', tr('Epocă')],
    ['medium', tr('Tehnică')], ['palette', tr('Paletă')]
  ],
  SeriesHeader: PhotoSeries,
  Story: MuseumLabel
}

export default function Cats({ back }) {
  return <Miniatures back={back} collection={collection} />
}
