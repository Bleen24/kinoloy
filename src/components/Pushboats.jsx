import { tr, language, localize } from '../i18n'
import React, { useEffect, useMemo, useState } from 'react';
import {
  Anchor,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Gauge,
  Layers
} from 'lucide-react';
import original from '../data/impingatoare.json'
import translations from '../en/impingatoare.json'
import Plate from './Plate';
import './maritime.css';
import './pushboats.css';

const data = localize(original, translations)

const POWER_SCALE_MAX = 10500;
const GLOBAL_ROMAN = ['I', 'II', 'III'];
const imagePath = (path) => path && '/impingatoare/' + path.replace(/^\.\//, '');

function isRomaniaAct(act) {
  return Boolean(
    act?.isRomaniaSection ||
      act?.id === 'romania' ||
      /rom[aâ]n|dun[aă]rea/i.test(`${act?.id || ''} ${act?.slug || ''}`)
  );
}

function normalizePushboatData(raw) {
  const section = raw?.section || {};
  const baseItems = Array.isArray(raw?.items) ? raw.items : [];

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
    actNumber: item.actNumber ?? extraRomaniaRaw?.number ?? 4,
    isRomaniaSection: true
  }));

  const allItems = [...baseItems, ...normalizedRomaniaItems];

  const rawActs = [...(section.acts || [])];
  const actById = new Map();
  const globalByNumber = new Map();

  rawActs.forEach((act) => {
    const copy = { ...act };
    actById.set(copy.id, copy);
    if (!isRomaniaAct(copy) && copy.number) {
      globalByNumber.set(copy.number, copy);
    }
  });

  if (normalizedRomaniaItems.length && !actById.has(romaniaActId)) {
    actById.set(romaniaActId, {
      id: romaniaActId,
      number: extraRomaniaRaw?.number ?? 4,
      slug: extraRomaniaRaw?.slug || 'dunarea-romaneasca',
      title: extraRomaniaRaw?.title || tr("Dunărea românească & Șantierele Navale"),
      period: extraRomaniaRaw?.period || '1950–2026',
      isRomaniaSection: true
    });
  }

  // Pregătim explicit structura pentru Actele I–III globale înaintea secțiunii separate România
  GLOBAL_ROMAN.forEach((roman, idx) => {
    const num = idx + 1;
    if (!globalByNumber.has(num) && !actById.has(`act-${num}`)) {
      const placeholder = {
        id: `act-${num}`,
        number: num,
        slug: `act-${num}`,
        title: `${tr("Actul")} ${roman} ${tr("— În pregătire")}`,
        period: '',
        placeholder: true
      };
      actById.set(placeholder.id, placeholder);
      globalByNumber.set(num, placeholder);
    }
  });

  allItems.forEach((item) => {
    if (item.actId && !actById.has(item.actId)) {
      actById.set(item.actId, {
        id: item.actId,
        number: item.actNumber ?? 99,
        slug: item.actId,
        title: item.actTitle || item.actId,
        period: '',
        isRomaniaSection: Boolean(item.isRomaniaSection)
      });
    }
  });

  // Actele globale ordonate 1..N, urmate întotdeauna separat de secțiunea România
  const acts = [...actById.values()].sort((a, b) => {
    const aRo = isRomaniaAct(a) ? 1 : 0;
    const bRo = isRomaniaAct(b) ? 1 : 0;
    if (aRo !== bRo) return aRo - bRo;
    return (a.number ?? 99) - (b.number ?? 99);
  });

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

  const tabLabels = {};
  (section.mediaTabs || []).forEach((t) => {
    if (t?.id && t?.label) tabLabels[t.id] = t.label;
  });

  return { section, acts, categories, entries, tabLabels };
}

const { section, acts, categories, entries, tabLabels } = normalizePushboatData(data);

function getActShortLabel(act) {
  if (act.shortTitle) return act.shortTitle;
  const parts = (act.title || '')
    .split(/\s*[—–:]\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length > 1 && /^sec[țt]iune/i.test(parts[0])) {
    return parts[1];
  }
  if (isRomaniaAct(act)) {
    const base = /^actul\s+/i.test(parts[0] || '') ? parts[1] || parts[0] : parts[0];
    return (base || tr("Dunărea românească")).split(/\s*&\s*/)[0].trim();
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
  if (!allYears.length) return tr("Navigație fluvială modernă");
  return `${Math.min(...allYears)}–${Math.max(...allYears)}`;
}

function renderSplitHeading(title = tr("Istoria împingătoarelor fluviale")) {
  const match = title.match(/^(Istoria)\s+(.+)$/i);
  if (!match) return title;
  return (
    <>
      {match[1]} <i>{match[2]}</i>
    </>
  );
}

function PushboatSpecs({ specs }) {
  if (!specs) return null;

  const powerHp = typeof specs.powerHp === 'number' ? specs.powerHp : null;
  const powerPct =
    powerHp && powerHp > 0
      ? Math.min(100, Math.max(2, (powerHp / POWER_SCALE_MAX) * 100))
      : 0;

  const specCells = [
    [tr("Șantier naval"), specs.shipyard],
    [tr("Cod proiect"), specs.projectCode],
    [tr("Dimensiuni & Pescaj"), specs.dimensions],
    [tr("Motorizare"), specs.propulsion],
    [tr("Putere totală"), specs.totalPower],
    [tr("Propulsie & Guvernare"), specs.propellers],
    [tr("Capacitate convoi"), specs.convoyCapacity],
    [tr("Nave reprezentative"), specs.notableVessels]
  ].filter(([, val]) => Boolean(val));

  return (
    <div className="pushboat-specs" aria-label={tr("Fișă tehnică navală")}>
      {powerHp !== null ? (
        <div className="pushboat-power">
          <div className="pushboat-power-head">
            <span className="pushboat-power-value">
              <Gauge size={14} aria-hidden="true" />
              <span>{tr("Putere instalată:")}</span>
              <strong>{powerHp.toLocaleString(tr("ro-RO"))} {tr("CP")}</strong>
              {specs.projectCode && (
                <span className="pushboat-project-badge">{specs.projectCode}</span>
              )}
            </span>
            <span className="pushboat-power-scale">
              {tr("Scală 0–10.500 CP (Dunăre / Rin → Mississippi)")}
            </span>
          </div>
          <div
            className="pushboat-power-track"
            role="progressbar"
            aria-label={`${tr("Putere instalată")} ${powerHp} ${tr("CP pe o scală de până la")} ${POWER_SCALE_MAX} ${tr("CP")}`}
            aria-valuemin={0}
            aria-valuemax={POWER_SCALE_MAX}
            aria-valuenow={powerHp}
          >
            <span
              className="pushboat-power-fill"
              style={{ width: `${powerPct.toFixed(2)}%` }}
            />
            <span
              className="pushboat-power-tick"
              style={{ left: `${((2400 / POWER_SCALE_MAX) * 100).toFixed(2)}%` }}
              title={tr("Etalon Dunăre: 2.400 CP (Oltenița R809)")}
            />
            <span
              className="pushboat-power-tick"
              style={{ left: `${((6000 / POWER_SCALE_MAX) * 100).toFixed(2)}%` }}
              title={tr("Super-împingătoare Rin / Paraná: 6.000 CP")}
            />
          </div>
        </div>
      ) : (
        (specs.projectCode || specs.totalPower) && (
          <div className="pushboat-nameplate">
            <span className="pushboat-nameplate-tag">
              <Anchor size={13} aria-hidden="true" />
              <span>{tr("Fișă tehnică de șantier")}</span>
            </span>
            <div className="pushboat-nameplate-badges">
              {specs.projectCode && <span>{specs.projectCode}</span>}
              {specs.totalPower && <strong>{specs.totalPower}</strong>}
            </div>
          </div>
        )
      )}

      <dl className="pushboat-specs-grid">
        {specCells.map(([label, value]) => (
          <div key={label} className="pushboat-spec-cell">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function PushboatLandmark({ entry }) {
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
    media?.src && {
      label: tabLabels.photo || tr("Fotografie"),
      zoomLabel: tr("Mărește fotografia"),
      src: imagePath(media.src),
      alt: media.alt,
      caption: media.caption
    },
    media?.modelSrc && {
      label: tabLabels.model || tr("Navomodel"),
      zoomLabel: tr("Mărește navomodelul"),
      src: imagePath(media.modelSrc),
      alt: media.modelAlt,
      caption: media.modelCaption
    },
    media?.profileSrc && {
      label: tabLabels.profile || tr("Profil tehnic"),
      zoomLabel: tr("Mărește profilul tehnic"),
      src: imagePath(media.profileSrc),
      alt: media.profileAlt,
      caption: media.profileCaption
    },
    media?.videoSrc && {
      label: tabLabels.video || tr("Video"),
      video: imagePath(media.videoSrc),
      src: imagePath(media.videoPoster),
      alt: media.videoAlt,
      caption: media.videoCaption
    }
  ].filter(Boolean);

  const accordionSections = [
    [tr("Provocarea fluvială"), problem],
    [tr("Inginerie & Arhitectură navală"), mechanics],
    [tr("Impactul istoric"), impact],
    [
      tr("Arhivă & Sursă verificată"),
      artifact && (
        <div className="pushboat-artifact">
          <h4>{artifact.name}</h4>
          <p className="pushboat-artifact-museum">{artifact.museum}</p>
          {artifact.specs && <p className="pushboat-artifact-specs">{artifact.specs}</p>}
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

        <PushboatSpecs specs={specs} />

        {accordionSections.map(([label, body]) => (
          <details key={label}>
            <summary>
              {label}
              <ChevronDown size={17} />
            </summary>
            <div className="pushboat-accordion-body">
              {typeof body === 'string' ? <p>{body}</p> : body}
            </div>
          </details>
        ))}
      </div>
    </article>
  );
}

export default function Pushboats({ back }) {
  const [selectedCategory, setSelectedCategory] = useState(tr("Toate"));
  const [selectedActId, setSelectedActId] = useState('all');

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target?.matches('.pushboats article')) target.scrollIntoView();
  }, []);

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
  const heroMedia = section.hero?.src
    ? section.hero
    : entries[0]?.media
    ? {
        src: entries[0].media.src,
        alt: entries[0].media.alt,
        caption: entries[0].media.caption
      }
    : null;

  const resetFilters = () => {
    setSelectedCategory(tr("Toate"));
    setSelectedActId('all');
  };

  return (
    <main className="maritime pushboats" lang={language}>
      <div className="logbook">
        <button type="button" onClick={back}>
          <ArrowLeft size={17} /> Kino Loy
        </button>

        <header>
          <div>
            <small> {tr("Flote fluviale & șantiere ·")} {getChronologySpan()}</small>
            <h1>{renderSplitHeading(section.title)}</h1>
            <p>{section.subtitle}</p>
          </div>
          {heroMedia && (
            <img
              src={imagePath(heroMedia.src)}
              alt={heroMedia.alt || section.title}
              title={heroMedia.caption}
              fetchpriority="high"
            />
          )}
        </header>

        <div className="pushboat-filters">
          <nav aria-label={tr("Filtrează după categorie")}>
            <span className="pushboat-filter-label">{tr("Categorii")}</span>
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
            <span className="pushboat-filter-label">{tr("Acte")}</span>
            <button
              type="button"
              aria-pressed={selectedActId === 'all'}
              onClick={() => setSelectedActId('all')}
            >
              {tr("Toate (")}{entriesInSelectedCategory.length})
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
                  title={totalForAct ? act.title : `${shortLabel} ${tr("— În pregătire")}`}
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

        <small className="pushboat-status" role="status">
          {shownEntries.length} {shownEntries.length === 1 ? tr("reper") : tr("repere")} ·{' '}
          {selectedCategory} ·{' '}
          {activeActObj ? getActShortLabel(activeActObj) : tr("Toate actele")}
        </small>

        {!shownEntries.length && (
          <div className="pushboat-empty">
            <p>
              {tr("Nu există încă repere pentru combinația selectată (")}{selectedCategory} ·{' '}
              {activeActObj ? getActShortLabel(activeActObj) : tr("Toate actele")}).
            </p>
            <button type="button" onClick={resetFilters}>
              {tr("Vezi toate reperele disponibile")}
            </button>
          </div>
        )}

        {visibleActs.map((act) => {
          const romaniaBlock = isRomaniaAct(act);
          return (
            <section
              key={act.id}
              className={`pushboat-act-section${romaniaBlock ? ' pushboat-romania-section' : ''}`}
              aria-labelledby={`heading-${act.slug || act.id}`}
            >
              <div className="pushboat-act-banner">
                <small>
                  {romaniaBlock
                    ? `${tr("Dosar special · Patrimoniu fluvial românesc ·")} ${act.period || '1950–2026'}`
                    : act.period}
                </small>
                <h2 id={`heading-${act.slug || act.id}`}>{act.title}</h2>
              </div>
              {act.shownItems.map((entry) => (
                <PushboatLandmark key={entry.id} entry={entry} />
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
