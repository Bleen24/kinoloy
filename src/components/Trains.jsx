import { tr, language, localize } from '../i18n'
import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Gauge,
  Layers
} from 'lucide-react';
import original from '../data/trenuri.json'
import translations from '../en/trenuri.json'
import Plate from './Plate';
import './maritime.css';
import './trains.css';

const data = localize(original, translations)

const SPEED_SCALE_MAX = 605;
const imagePath = (path) => path && '/trenuri/' + path.replace(/^\.\//, '');

function normalizeTrainData(raw) {
  const section = raw?.section || {};
  const baseItems = Array.isArray(raw?.items) ? raw.items : [];

  // Pregătit pentru extinderea automată cu Actele IV–V și o secțiune/act dedicat României
  const extraRomaniaRaw = raw?.romania || section?.romania;
  const extraRomaniaList = Array.isArray(extraRomaniaRaw)
    ? extraRomaniaRaw
    : Array.isArray(extraRomaniaRaw?.items)
    ? extraRomaniaRaw.items
    : [];

  const romaniaActId = extraRomaniaRaw?.id || 'romania';
  const normalizedRomaniaItems = extraRomaniaList.map((item) => ({
    ...item,
    actId: item.actId || romaniaActId,
    actNumber: item.actNumber ?? extraRomaniaRaw?.number ?? 99
  }));

  const allItems = [...baseItems, ...normalizedRomaniaItems];

  const actMap = new Map();
  (section.acts || []).forEach((act) => {
    actMap.set(act.id, { ...act });
  });

  if (normalizedRomaniaItems.length && !actMap.has(romaniaActId)) {
    actMap.set(romaniaActId, {
      id: romaniaActId,
      number: extraRomaniaRaw?.number ?? 99,
      slug: extraRomaniaRaw?.slug || 'romania',
      title: extraRomaniaRaw?.title || tr("România — Istoria căilor ferate românești"),
      period: extraRomaniaRaw?.period || '',
      shortTitle: extraRomaniaRaw?.shortTitle || tr("România")
    });
  }

  allItems.forEach((item) => {
    if (item.actId && !actMap.has(item.actId)) {
      actMap.set(item.actId, {
        id: item.actId,
        number: item.actNumber ?? 99,
        slug: item.actId,
        title: item.actTitle || item.actId,
        period: ''
      });
    }
  });

  const acts = [...actMap.values()].sort((a, b) => (a.number ?? 99) - (b.number ?? 99));
  const actOrder = new Map(acts.map((act, idx) => [act.id, idx]));

  const entries = [...allItems].sort(
    (a, b) =>
      (actOrder.get(a.actId) ?? a.actNumber ?? 99) -
        (actOrder.get(b.actId) ?? b.actNumber ?? 99) ||
      (a.yearSort ?? 0) - (b.yearSort ?? 0)
  );

  const categorySet = new Set(section.categories || []);
  entries.forEach((item) => {
    if (item.category) categorySet.add(item.category);
  });
  const categories = [...categorySet];

  return { section, acts, categories, entries };
}

const { section, acts, categories, entries } = normalizeTrainData(data);

function isRomaniaAct(act) {
  return Boolean(
    act?.id === 'romania' ||
      act?.isRomaniaSection ||
      /rom[aâ]nia/i.test(`${act?.id || ''} ${act?.slug || ''}`)
  );
}

function getActShortLabel(act) {
  if (act.shortTitle) return act.shortTitle;
  const parts = (act.title || '')
    .split(/\s*[—–:]\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length > 1 && /^sec[țt]iune/i.test(parts[0])) {
    return parts[1];
  }
  if (isRomaniaAct(act) && !/^rom[aâ]nia/i.test(parts[0] || '')) {
    return parts[1] || tr("România pe șine");
  }
  if (parts[0]) return parts[0];
  return act.number ? `${tr("Actul")} ${act.number}` : act.id;
}

function getChronologySpan() {
  const actYears = acts
    .flatMap((a) => (a.period || '').match(/\d{4}/g) || [])
    .map(Number);
  const itemYears = entries.map((e) => e.yearSort).filter(Boolean);
  const allYears = [...actYears, ...itemYears];
  if (!allYears.length) return tr("1804–prezent");
  return `${Math.min(...allYears)}–${Math.max(...allYears)}`;
}

function renderSplitHeading(title = tr("Istoria trenurilor")) {
  const match = title.match(/^(Istoria)\s+(.+)$/i);
  if (!match) return title;
  return (
    <>
      {match[1]} <i>{match[2]}</i>
    </>
  );
}

function SpecsBar({ specs }) {
  if (!specs) return null;
  const speed = typeof specs.maxSpeedKmh === 'number' ? specs.maxSpeedKmh : null;
  const speedPct =
    speed && speed > 0
      ? Math.min(100, Math.max(1.8, (speed / SPEED_SCALE_MAX) * 100))
      : 0;

  const specCells = [
    [tr("Tracțiune"), specs.traction],
    [tr("Configurație"), specs.wheelArrangement],
    [tr("Ecartament"), specs.gauge],
    [tr("Putere / Anvergură"), specs.power],
    [tr("Masă / Gabarit"), specs.weight],
    [tr("Constructor"), specs.builder]
  ].filter(([, val]) => Boolean(val));

  return (
    <div className="train-specs" aria-label={tr("Specificații tehnice")}>
      {speed !== null && (
        <div className="train-speed">
          <div className="train-speed-head">
            <span className="train-speed-value">
              <Gauge size={14} aria-hidden="true" />
              <span>{tr("Viteză de referință:")}</span>
              <strong>{speed} km/h</strong>
            </span>
            <span className="train-speed-scale">
              {tr("Scală 0–")}{SPEED_SCALE_MAX} {tr("km/h (abur → TGV / Maglev)")}
            </span>
          </div>
          <div
            className="train-speed-track"
            role="progressbar"
            aria-label={`${tr("Viteză maximă")} ${speed} ${tr("km/h pe o scală de până la")} ${SPEED_SCALE_MAX} km/h`}
            aria-valuemin={0}
            aria-valuemax={SPEED_SCALE_MAX}
            aria-valuenow={speed}
          >
            <span
              className="train-speed-fill"
              style={{ width: `${speedPct.toFixed(2)}%` }}
            />
            <span
              className="train-speed-tick"
              style={{ left: `${((203 / SPEED_SCALE_MAX) * 100).toFixed(2)}%` }}
              title={tr("Apogeul aburului: 203 km/h (Mallard, 1938)")}
            />
            <span
              className="train-speed-tick"
              style={{ left: `${((320 / SPEED_SCALE_MAX) * 100).toFixed(2)}%` }}
              title={tr("Mare viteză pe șină: 320 km/h (Shinkansen / TGV)")}
            />
          </div>
        </div>
      )}

      <dl className="train-specs-grid">
        {specCells.map(([label, value]) => (
          <div key={label} className="train-spec-cell">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function TrainLandmark({ entry }) {
  const {
    id,
    period,
    category,
    region,
    title,
    summary,
    problem,
    mechanics,
    impact,
    specs,
    artifact,
    media
  } = entry;

  const views = [
    {
      label: tr("Fotografie"),
      src: imagePath(media.src),
      alt: media.alt,
      caption: media.caption
    },
    ...(media.modelSrc
      ? [
          {
            label: tr("Machetă"),
            src: imagePath(media.modelSrc),
            alt: media.modelAlt,
            caption: media.modelCaption
          }
        ]
      : [])
  ];

  const accordionSections = [
    [tr("Provocarea"), problem],
    [tr("Soluția tehnică"), mechanics],
    [tr("Impactul istoric"), impact],
    [
      tr("Muzeu & Sursă verificată"),
      artifact && (
        <div className="train-artifact">
          <h4>{artifact.name}</h4>
          <p className="train-artifact-museum">{artifact.museum}</p>
          {artifact.specs && <p className="train-artifact-specs">{artifact.specs}</p>}
          {artifact.sourceUrl && (
            <a href={artifact.sourceUrl} target="_blank" rel="noopener noreferrer">
              {artifact.sourceLabel || artifact.sourceUrl} <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      )
    ]
  ].filter(([, content]) => Boolean(content));

  return (
    <article id={id}>
      <div className="sea-date">{period}</div>
      <div className="sea-story">
        <div className="sea-intro">
          <section>
            <small>
              {category} · {region}
            </small>
            <h3>{title}</h3>
            <p>{summary}</p>
          </section>
          <Plate id={id} media={media} views={views} />
        </div>

        <SpecsBar specs={specs} />

        {accordionSections.map(([label, body]) => (
          <details key={label}>
            <summary>
              {label}
              <ChevronDown size={17} />
            </summary>
            <div className="train-accordion-body">
              {typeof body === 'string' ? <p>{body}</p> : body}
            </div>
          </details>
        ))}
      </div>
    </article>
  );
}

export default function Trains({ back }) {
  const [selectedCategory, setSelectedCategory] = useState(tr("Toate"));
  const [selectedActId, setSelectedActId] = useState('all');

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target?.matches('.trains article')) target.scrollIntoView();
  }, []);

  // Contoare live: categoriile reflectă actul selectat, iar actele reflectă categoria selectată
  const entriesInSelectedAct = useMemo(
    () =>
      selectedActId === 'all'
        ? entries
        : entries.filter((e) => e.actId === selectedActId),
    [selectedActId]
  );

  const entriesInSelectedCategory = useMemo(
    () =>
      selectedCategory === tr("Toate")
        ? entries
        : entries.filter((e) => e.category === selectedCategory),
    [selectedCategory]
  );

  const categoryCounts = useMemo(() => {
    const map = new Map();
    categories.forEach((cat) => {
      map.set(
        cat,
        entriesInSelectedAct.filter((e) => e.category === cat).length
      );
    });
    return map;
  }, [entriesInSelectedAct]);

  const actCounts = useMemo(() => {
    const map = new Map();
    acts.forEach((act) => {
      map.set(
        act.id,
        entriesInSelectedCategory.filter((e) => e.actId === act.id).length
      );
    });
    return map;
  }, [entriesInSelectedCategory]);

  const shownEntries = useMemo(
    () =>
      entries.filter(
        (e) =>
          (selectedCategory === tr("Toate") || e.category === selectedCategory) &&
          (selectedActId === 'all' || e.actId === selectedActId)
      ),
    [selectedCategory, selectedActId]
  );

  const visibleActs = useMemo(
    () =>
      acts
        .map((act) => ({
          ...act,
          totalItems: entries.filter((e) => e.actId === act.id).length,
          shownItems: shownEntries.filter((e) => e.actId === act.id)
        }))
        .filter(
          (act) =>
            (selectedActId === 'all' || act.id === selectedActId) &&
            act.shownItems.length > 0
        ),
    [shownEntries, selectedActId]
  );

  const activeActObj = acts.find((a) => a.id === selectedActId);
  const resetFilters = () => {
    setSelectedCategory(tr("Toate"));
    setSelectedActId('all');
  };

  return (
    <main className="maritime trains" lang={language}>
      <div className="logbook">
        <button type="button" onClick={back}>
          <ArrowLeft size={17} /> Kino Loy
        </button>

        <header>
          <div>
            <small>{tr("Cronologie feroviară ·")} {getChronologySpan()}</small>
            <h1>{renderSplitHeading(section.title)}</h1>
            <p>{section.subtitle}</p>
          </div>
          <img
            src={imagePath(section.hero?.src)}
            alt={section.hero?.alt || section.title}
            title={section.hero?.caption}
            fetchpriority="high"
          />
        </header>

        <div className="train-filters">
          <nav aria-label={tr("Filtrează după categorie")}>
            <span className="train-filter-label">{tr("Categorii")}</span>
            <button
              type="button"
              aria-pressed={selectedCategory === tr("Toate")}
              onClick={() => setSelectedCategory(tr("Toate"))}
            >
              <Layers size={15} />
              {tr("Toate (")}{entriesInSelectedAct.length})
            </button>
            {categories.map((cat) => {
              const count = categoryCounts.get(cat) ?? 0;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selectedCategory === cat}
                  data-empty={count === 0 ? 'true' : undefined}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </nav>

          <nav aria-label={tr("Filtrează după act")}>
            <span className="train-filter-label">{tr("Acte")}</span>
            <button
              type="button"
              aria-pressed={selectedActId === 'all'}
              onClick={() => setSelectedActId('all')}
            >
              {tr("Toate actele")}
            </button>
            {acts.map((act) => {
              const totalForAct = entries.filter((e) => e.actId === act.id).length;
              const count = actCounts.get(act.id) ?? 0;
              const shortLabel = getActShortLabel(act);
              const romaniaTab = isRomaniaAct(act);
              return (
                <button
                  key={act.id}
                  type="button"
                  disabled={!totalForAct}
                  title={act.title || tr("În pregătire")}
                  aria-pressed={selectedActId === act.id}
                  data-romania={romaniaTab ? 'true' : undefined}
                  data-empty={totalForAct > 0 && count === 0 ? 'true' : undefined}
                  onClick={() => setSelectedActId(act.id)}
                >
                  {shortLabel}
                  {totalForAct > 0 ? ` (${count})` : ''}
                </button>
              );
            })}
          </nav>
        </div>

        <small className="train-status" role="status">
          {shownEntries.length} {shownEntries.length === 1 ? tr("reper") : tr("repere")} ·{' '}
          {selectedCategory} ·{' '}
          {activeActObj ? getActShortLabel(activeActObj) : tr("Toate actele")}
        </small>

        {!shownEntries.length && (
          <div className="train-empty">
            <p>
              {tr("Nu există repere pentru combinația curentă de filtre (")}{selectedCategory} ·{' '}
              {activeActObj ? getActShortLabel(activeActObj) : tr("Toate actele")}).
            </p>
            <button type="button" onClick={resetFilters}>
              {tr("Resetează filtrele")}
            </button>
          </div>
        )}

        {visibleActs.map((act) => {
          const romaniaBlock = isRomaniaAct(act);
          return (
            <section
              key={act.id}
              className={`train-act-section${romaniaBlock ? ' train-romania-section' : ''}`}
              aria-labelledby={`heading-${act.slug || act.id}`}
            >
              <div className="train-act-banner">
                <small>
                  {romaniaBlock
                    ? `${tr("Dosar special · Patrimoniu feroviar național ·")} ${act.period || '1854–2026'}`
                    : act.period}
                </small>
                <h2 id={`heading-${act.slug || act.id}`}>
                  {romaniaBlock ? getActShortLabel(act) : act.title}
                </h2>
              </div>
              {act.shownItems.map((entry) => (
                <TrainLandmark key={entry.id} entry={entry} />
              ))}
            </section>
          );
        })}

        <footer>
          <button type="button" onClick={back}>
            <ArrowLeft size={17} /> Kino Loy
          </button>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            {tr("Sus ↑")}
          </button>
        </footer>
      </div>
    </main>
  );
}
