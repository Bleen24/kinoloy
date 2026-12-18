import { tr, language, localize } from '../i18n'
import React, { useState } from 'react'
import { ArrowLeft, ArrowUpRight, ChevronDown, Layers } from 'lucide-react'
import original from '../data/romania-miniaturi.json'
import translations from '../en/romania-miniaturi.json'
import Plate from './Plate'
import './maritime.css'
import './romania.css'

const data = localize(original, translations)

const { section, items } = data
const imagePath = path => '/' + section.id + '/' + path.replace(/^\.\//, '')
const acts = [...section.acts].sort((a,b) => a.number - b.number).map(act => ({
  ...act,
  episodes: items.filter(item => item.actId === act.id).sort((a,b) => a.yearSort - b.yearSort)
}))
const numerals = ['I', 'II', 'III', 'IV', 'V']

function Episode({ entry }) {
  const { id, period, region, title, summary, media, context, tactics, impact, wargame, sources } = entry
  const views = [
    { label: tr("Masa DBM (15 mm)"), src: imagePath(media.dbmSrc), alt: media.dbmAlt, caption: media.dbmCaption },
    { label: tr("Unități DBA (28 mm)"), src: imagePath(media.dbaSrc), alt: media.dbaAlt, caption: media.dbaCaption }
  ]
  return <article id={id}>
    <div className="sea-date">{period}</div>
    <div className="sea-story">
      <div className="sea-intro">
        <section>
          <small>{region}</small>
          <h3>{title}</h3>
          <p>{summary}</p>
        </section>
        <Plate id={id} media={media} views={views}/>
      </div>
      <details>
        <summary><span>{tr("Citește fișa completă")}</span><span>{tr("Închide fișa")}</span><ChevronDown size={18}/></summary>
        <div className="sea-file">
          <section>
            <h4>{tr("Context istoric")}</h4><p>{context}</p>
            <h4>{tr("Desfășurare tactică")}</h4><p>{tactics}</p>
            <h4>{tr("Impact")}</h4><p>{impact}</p>
            <h4>{tr("Surse")}</h4>
            {sources.map(source => <p key={source.label}>
              {source.label}<br/>
              <a href={source.url} target="_blank" rel="noopener noreferrer">
                {source.institution || source.url} <ArrowUpRight size={15}/>
              </a>
            </p>)}
          </section>
          <aside>
            <h4>{tr("Fișa de armată (DBA / DBM)")}</h4>
            <p><strong>{tr("Scară")}</strong><br/>{wargame.scale}</p>
            <p><strong>{tr("Teren")}</strong><br/>{wargame.terrain}</p>
            <ul>{wargame.armies.map(({ side, elements }) =>
              <li key={side}><strong>{side}</strong><br/>{elements}</li>)}</ul>
            <p><strong>{tr("Factor decisiv")}</strong><br/>{wargame.decisiveFactor}</p>
          </aside>
        </div>
      </details>
    </div>
  </article>
}

export default function Romania({ back }) {
  const [filter, setFilter] = useState(null)
  const shown = acts.filter(act => act.episodes.length && (!filter || filter === act.id))
  const count = shown.reduce((total, act) => total + act.episodes.length, 0)
  return <main className="maritime romania" lang={language}>
    <div className="logbook">
      <button onClick={back}><ArrowLeft size={17}/> Kino Loy</button>
      <header>
        <div>
          <small>{tr("Istorie militară · DBA / DBM")}</small>
          <h1>{section.title}</h1>
          <p>{section.subtitle}</p>
        </div>
        <img src={imagePath(section.hero.src)} alt={section.hero.alt} title={section.hero.caption} fetchpriority="high"/>
      </header>
      <nav aria-label={tr("Filtrează episoadele după act")}>
        <button aria-pressed={!filter} onClick={() => setFilter(null)}><Layers size={16}/>{tr("Toate (")}{items.length})</button>
        {numerals.map((roman, index) => {
          const act = acts.find(item => item.number === index + 1)
          return <button key={roman} disabled={!act?.episodes.length} title={act?.title || tr("În pregătire")}
            aria-pressed={filter === act?.id} onClick={() => setFilter(act.id)}>
            {tr("Actul")} {roman}{act?.episodes.length ? ` (${act.episodes.length})` : ''}
          </button>
        })}
        <small role="status">{count} {count === 1 ? tr("episod") : tr("episoade")}</small>
      </nav>
      {shown.map(act => <section key={act.id} aria-labelledby={act.id}>
        <small>{act.period}</small>
        <h2 id={act.id}>{act.title}</h2>
        {act.episodes.map(entry => <Episode key={entry.id} entry={entry}/>)}
      </section>)}
      <footer><button onClick={back}><ArrowLeft size={17}/> Kino Loy</button>
        <button onClick={() => window.scrollTo(0,0)}>{tr("Sus ↑")}</button></footer>
    </div>
  </main>
}
