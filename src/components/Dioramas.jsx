import React from 'react'
import { ChevronDown } from 'lucide-react'
import { language, localize, tr } from '../i18n'
import Miniatures, { prepareCollection } from './Miniatures'
import original from '../data/diorame.json'
import translations from '../en/diorame.json'
import './dioramas.css'

function PlaceStories({ item }) {
  return <details>
    <summary>{tr('Citește povestea locurilor')}<ChevronDown size={17} /></summary>
    <div className="train-accordion-body">
      {item.stories.map(story => <section key={story.title} className="place-story">
        <div>
          <h3>{story.title}</h3>
          <small>{story.period}</small>
        </div>
        <p>{story.text}</p>
      </section>)}
      <aside className="train-artifact place-contrast">
        <h3>{tr('Contrastul din dioramă')}</h3>
        <p>{item.contrast}</p>
      </aside>
    </div>
  </details>
}

const data = localize(original, translations)
const collection = {
  ...prepareCollection(data, src => src.replace(/^\.\/images\//, '/img/diorame/')),
  cities: [...new Set(data.items.map(item => item.city))].sort((a, b) => a.localeCompare(b, language)),
  eyebrow: tr('Locuri în miniatură'),
  countLabel: n => n + ' ' + (n === 1 ? tr('dioramă') : tr('diorame')),
  previous: tr('Diorama precedentă'),
  next: tr('Diorama următoare'),
  pictureLabel: tr('Dioramă'),
  tags: item => <span>{item.city} · {item.category}</span>,
  kicker: item => item.region,
  fields: [
    ['location', tr('Locație')], ['landmarksInScene', tr('Repere în cadru')],
    ['keyYears', tr('Ani-cheie')], ['atmosphere', tr('Atmosferă')],
    ['scaleStyle', tr('Scară & stil')], ['coordinates', tr('Coordonate')]
  ],
  Story: PlaceStories
}

export default function Dioramas({ back }) {
  return <Miniatures back={back} collection={collection} />
}
