import React from 'react'
import { ChevronDown } from 'lucide-react'
import { localize, tr } from '../i18n'
import Miniatures, { prepareCollection } from './Miniatures'
import original from '../data/gari.json'
import translations from '../en/gari.json'

const stories = [['history', tr('Istoric')], ['architecture', tr('Arhitectură')], ['today', tr('Astăzi')]]
const fields = [
  ['line', tr('Linie')], ['inaugurated', tr('Inaugurare')], ['currentBuilding', tr('Clădirea actuală')],
  ['architecture', tr('Arhitectură')], ['traction', tr('Tracțiune')], ['trainInScene', tr('Tren în scenă')]
]

const collection = {
  ...prepareCollection(localize(original, translations), src => '/gari/' + src.replace(/^\.\//, '')),
  eyebrow: tr('Arhitectură feroviară') + ' · 2026',
  countLabel: n => n + ' ' + (n === 1 ? tr('gară') : tr('gări')),
  previous: tr('Gara precedentă'),
  next: tr('Gara următoare'),
  tags: ({ city, inaugurated, country, electrified }) => <>
    <span>{city} · {inaugurated} · {country}</span>
    <span>{electrified ? tr('Electrificată') : tr('Neelectrificată')}</span>
  </>,
  kicker: item => item.category + ' · ' + item.region,
  fields,
  Story: ({ item }) => stories.map(([key, label]) => <details key={key}>
    <summary>{label}<ChevronDown size={17} /></summary>
    <div className="train-accordion-body"><p>{item[key]}</p></div>
  </details>)
}

export default function Stations({ back }) {
  return <Miniatures back={back} collection={collection} />
}
