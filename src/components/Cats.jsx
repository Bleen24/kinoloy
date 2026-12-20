import React from 'react'
import { Camera, ChevronDown } from 'lucide-react'
import { localize, tr } from '../i18n'
import Miniatures, { prepareCollection } from './Miniatures'
import original from '../data/pisici.json'
import translations from '../en/pisici.json'
import './cats.css'

function Subjects({ subjects, photo, open }) {
  return <section className="cat-models" aria-labelledby="models-title">
    <div className="cat-models-heading">
      <h2 id="models-title">{tr('Modelele colecției')}</h2>
      {photo && <button aria-haspopup="dialog" onClick={open}>
        <Camera size={17} />{tr('Fotografie originală')}
      </button>}
    </div>
    <div className="cat-portraits">
      {subjects.map(subject => <section key={subject.id}>
        <h3>{subject.name} <small>{subject.position}</small></h3>
        <p>{subject.coat}</p>
        <p>{subject.note}</p>
      </section>)}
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

const collection = {
  ...prepareCollection(localize(original, translations), src => src.replace(/^\.\/images\//, '/img/pisici/')),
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
  Intro: Subjects,
  Story: MuseumLabel
}

export default function Cats({ back }) {
  return <Miniatures back={back} collection={collection} />
}
