import { tr, language, localize } from '../i18n';
import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronDown, Globe, Layers, MapPin } from 'lucide-react';
import original from '../data/istoria-lumii.json';
import translations from '../en/istoria-lumii.json';
import Plate from './Plate';
import WorldGlobeMap, { formatCoords, isSymbolicLocation } from './WorldGlobeMap';
import './maritime.css';
import './world-history.css';

const data = localize(original, translations);
const pluralRules = new Intl.PluralRules(language);

function formatEntryCount(count) {
  if (count === 1) return `1 ${tr('reper')}`;
  const separator = language === 'ro' && pluralRules.select(count) === 'other' ? ' de ' : ' ';
  return count + separator + tr('repere');
}

function plateUrl(path) {
  return path?.startsWith('/') && typeof __BUILD_ID__ !== 'undefined'
    ? `${path}?v=${__BUILD_ID__}`
    : path;
}

function normalizeWorldHistoryData(raw) {
  const section = raw?.section || {};
  const sectionId = section.id || 'istoria-lumii';
  const rawItems = Array.isArray(raw?.items) ? raw.items : [];

  const mediaTabs = Array.isArray(section.mediaTabs) && section.mediaTabs.length
    ? section.mediaTabs
    : [
        { id: 'photo', label: tr('Fotografie') },
        { id: 'diorama', label: tr('Dioramă') }
      ];

  const chapterMap = new Map();
  (section.chapters || []).forEach((ch) => {
    if (ch?.id) chapterMap.set(ch.id, { ...ch });
  });

  rawItems.forEach((item) => {
    const ch = item?.chapter;
    const chId = ch?.id || item?.chapterId;
    if (chId && !chapterMap.has(chId)) {
      chapterMap.set(chId, {
        id: chId,
        number: ch?.number ?? item?.chapterNumber ?? 999,
        title: ch?.title || item?.chapterTitle || chId,
        period: ch?.period || item?.chapterPeriod || ''
      });
    } else if (chId && ch?.period && !chapterMap.get(chId).period) {
      chapterMap.get(chId).period = ch.period;
    }
  });

  const chapters = [...chapterMap.values()].sort(
    (a, b) => (a.number ?? 999) - (b.number ?? 999)
  );
  const chapterOrder = new Map(chapters.map((ch, idx) => [ch.id, idx]));

  const entries = rawItems
    .map((item) => ({
      ...item,
      chapterId: item?.chapter?.id || item?.chapterId || chapters[0]?.id || 'cap-1'
    }))
    .sort(
      (a, b) =>
        (chapterOrder.get(a.chapterId) ?? 999) - (chapterOrder.get(b.chapterId) ?? 999) ||
        (a.order ?? 9999) - (b.order ?? 9999) ||
        (a.yearSort ?? 0) - (b.yearSort ?? 0)
    );

  const categorySet = new Set(section.categories || []);
  entries.forEach((item) => {
    if (item.category) categorySet.add(item.category);
  });
  const categories = [...categorySet];

  return { section, sectionId, mediaTabs, chapters, categories, entries };
}

const { section, sectionId, mediaTabs, chapters, categories, entries } = normalizeWorldHistoryData(data);

const imagePath = (src) => {
  if (!src) return src;
  return src.startsWith('/') ? src : `/${sectionId}/${src.replace(/^\.\//, '')}`;
};

function buildMediaViews(mediaObj, tabs, fallbackMedia) {
  if (!mediaObj) return [];
  return tabs
    .map((tab) => {
      let src;
      let alt;
      let caption;
      if (tab.id === 'photo') {
        src = mediaObj.src;
        alt = mediaObj.alt;
        caption = mediaObj.caption;
      } else if (tab.id === 'diorama') {
        src = mediaObj.dioramaSrc;
        alt = mediaObj.dioramaAlt || fallbackMedia?.dioramaAlt || mediaObj.alt;
        caption = mediaObj.dioramaCaption || mediaObj.caption;
      } else {
        src = mediaObj[`${tab.id}Src`];
        alt = mediaObj[`${tab.id}Alt`] || mediaObj.alt;
        caption = mediaObj[`${tab.id}Caption`] || mediaObj.caption;
      }
      if (!src) return null;
      return {
        id: tab.id,
        label: tab.label,
        src: imagePath(src),
        alt: alt || '',
        caption: caption || '',
        zoomLabel: tr('Mărește imaginea')
      };
    })
    .filter(Boolean);
}

const SPEC_LABELS = {
  period: () => tr('Perioadă'),
  hominin: () => tr('Specie / Hominin'),
  technology: () => tr('Tehnologie'),
  keySites: () => tr('Situri-cheie'),
  scaleDiorama: () => tr('Scară dioramă')
};

function formatSpecLabel(key) {
  if (SPEC_LABELS[key]) return SPEC_LABELS[key]();
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/[_-]+/g, ' ')
    .replace(/^\w/, (ch) => ch.toUpperCase());
}

function renderSplitTitle(title = '') {
  const idx = title.indexOf(' — ');
  if (idx === -1) return title;
  return (
    <>
      {title.slice(0, idx)} <span className="wh-title-dash">—</span> <i>{title.slice(idx + 3)}</i>
    </>
  );
}

function WorldHistoryCard({ entry, onFocusOnGlobe }) {
  const {
    id,
    order,
    era,
    periodLabel,
    category,
    region,
    title,
    subtitle,
    summary,
    context,
    mechanics,
    impact,
    artifact,
    specs,
    location,
    media
  } = entry;

  const views = useMemo(() => buildMediaViews(media, mediaTabs), [media]);
  const specEntries = specs
    ? Object.entries(specs).filter(([, val]) => val !== undefined && val !== null && val !== '')
    : [];
  const hasLocation = location?.lat != null && location?.lng != null;
  const symbolic = isSymbolicLocation(location);
  const locName = language === 'en' && location?.nameEn ? location.nameEn : location?.name;

  return (
    <article id={id} className="wh-card">
      <div className="wh-card-header">
        <div className="wh-card-meta">
          {era && <span className="wh-era-badge">{era}</span>}
          {order != null && (
            <span className="wh-order-badge">
              {tr('Reperul')} {order}
            </span>
          )}
          <small className="wh-card-taxonomy">
            {[periodLabel, category, region].filter(Boolean).join(' · ')}
          </small>
          {hasLocation && (
            <a
              href="#wh-atlas"
              className="wh-loc-chip"
              onClick={(e) => {
                e.preventDefault();
                onFocusOnGlobe(id);
              }}
            >
              <MapPin size={13} aria-hidden="true" />
              <span>{locName}</span>
              <span className="wh-loc-chip-coords">{formatCoords(location.lat, location.lng)}</span>
              <span className="wh-loc-chip-action">· {tr('Vezi pe glob ↑')}</span>
            </a>
          )}
        </div>
        <h3>{title}</h3>
        {subtitle && <p className="wh-card-subtitle">{subtitle}</p>}
      </div>

      <div className="wh-card-media">
        <Plate id={id} media={media} views={views} />
      </div>

      <details className="wh-dossier">
        <summary>
          <span>{tr('Citește fișa istorică')}</span>
          <span>{tr('Închide fișa istorică')}</span>
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <div className="wh-dossier-body">
          {summary && <p className="wh-dossier-summary">{summary}</p>}

          <div className="wh-dossier-grid">
            <div className="wh-dossier-narrative">
              {context && (
                <section>
                  <h4>{tr('Context istoric')}</h4>
                  <p>{context}</p>
                </section>
              )}
              {mechanics && (
                <section>
                  <h4>{tr('Mecanism & Tehnologie')}</h4>
                  <p>{mechanics}</p>
                </section>
              )}
              {impact && (
                <section>
                  <h4>{tr('Impact civilizațional')}</h4>
                  <p>{impact}</p>
                </section>
              )}
              {artifact && (
                <section className="wh-artifact">
                  <small>{tr('Artefact & Repere muzeale')}</small>
                  <h5>{artifact.name}</h5>
                  {artifact.museum && <p className="wh-artifact-museum">{artifact.museum}</p>}
                  {artifact.specs && <p className="wh-artifact-specs">{artifact.specs}</p>}
                  {artifact.sourceUrl && (
                    <a href={artifact.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {artifact.sourceLabel || artifact.sourceUrl} <ArrowUpRight size={14} />
                    </a>
                  )}
                </section>
              )}
            </div>

            {(specEntries.length > 0 || hasLocation) && (
              <aside className="wh-specs" aria-label={tr('Caseta tehnică')}>
                <h4>{tr('Caseta tehnică')}</h4>
                <dl className="wh-specs-list">
                  {specEntries.map(([key, value]) => (
                    <div key={key} className="wh-spec-row">
                      <dt>{formatSpecLabel(key)}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                  {hasLocation && (
                    <div className="wh-spec-row">
                      <dt>
                        {symbolic ? tr('Coordonate orientative') : tr('Coordonate')}
                      </dt>
                      <dd>
                        <div>{locName}</div>
                        <a
                          href="#wh-atlas"
                          className="wh-coord-link"
                          onClick={(e) => {
                            e.preventDefault();
                            onFocusOnGlobe(id);
                          }}
                        >
                          <Globe size={13} aria-hidden="true" />
                          <span>{formatCoords(location.lat, location.lng)}</span>
                          <span className="wh-coord-link-action">· {tr('Vezi pe glob ↑')}</span>
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </aside>
            )}
          </div>
        </div>
      </details>
    </article>
  );
}

export default function WorldHistory({ back }) {
  const [heroViewIdx, setHeroViewIdx] = useState(0);
  const [selectedChapterId, setSelectedChapterId] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeGeoId, setActiveGeoId] = useState(() => entries[0]?.id || null);
  const [globeFocusSeq, setGlobeFocusSeq] = useState(0);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const target = document.getElementById(hash);
    if (target?.matches('.world-history article')) target.scrollIntoView();
  }, []);

  const heroViews = useMemo(
    () => buildMediaViews(section.hero, mediaTabs, entries[0]?.media),
    []
  );

  const entriesInSelectedChapter = useMemo(
    () =>
      selectedChapterId === 'all'
        ? entries
        : entries.filter((e) => e.chapterId === selectedChapterId),
    [selectedChapterId]
  );

  const entriesInSelectedCategory = useMemo(
    () =>
      selectedCategory === 'all'
        ? entries
        : entries.filter((e) => e.category === selectedCategory),
    [selectedCategory]
  );

  const chapterCounts = useMemo(() => {
    const map = new Map();
    chapters.forEach((ch) => {
      map.set(
        ch.id,
        entriesInSelectedCategory.filter((e) => e.chapterId === ch.id).length
      );
    });
    return map;
  }, [entriesInSelectedCategory]);

  const categoryCounts = useMemo(() => {
    const map = new Map();
    categories.forEach((cat) => {
      map.set(
        cat,
        entriesInSelectedChapter.filter((e) => e.category === cat).length
      );
    });
    return map;
  }, [entriesInSelectedChapter]);

  const shownEntries = useMemo(
    () =>
      entries.filter(
        (e) =>
          (selectedChapterId === 'all' || e.chapterId === selectedChapterId) &&
          (selectedCategory === 'all' || e.category === selectedCategory)
      ),
    [selectedChapterId, selectedCategory]
  );

  const visibleChapters = useMemo(
    () =>
      chapters
        .map((ch) => ({
          ...ch,
          shownItems: shownEntries.filter((e) => e.chapterId === ch.id)
        }))
        .filter(
          (ch) =>
            (selectedChapterId === 'all' || ch.id === selectedChapterId) &&
            ch.shownItems.length > 0
        ),
    [shownEntries, selectedChapterId]
  );

  const activeChapter = chapters.find((ch) => ch.id === selectedChapterId);
  const resetFilters = () => {
    setSelectedChapterId('all');
    setSelectedCategory('all');
  };

  useEffect(() => {
    if (shownEntries.length && !shownEntries.some((e) => e.id === activeGeoId)) {
      setActiveGeoId(shownEntries[0].id);
    }
  }, [shownEntries, activeGeoId]);

  const jumpToCard = (id) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const focusOnGlobe = (id) => {
    setActiveGeoId(id);
    setGlobeFocusSeq((s) => s + 1);
    const atlas = document.getElementById('wh-atlas');
    if (atlas) atlas.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const chapterLabel = activeChapter
    ? `${tr('Capitolul')} ${activeChapter.number}: ${activeChapter.title}`
    : tr('Toate capitolele');
  const categoryLabel = selectedCategory === 'all' ? tr('Toate categoriile') : selectedCategory;

  return (
    <main className="maritime world-history" lang={language}>
      <div className="logbook">
        <button type="button" className="wh-back" onClick={back}>
          <ArrowLeft size={17} /> Kino Loy
        </button>

        <header className="wh-hero">
          <div className="wh-hero-copy">
            <small className="wh-eyebrow">
              {tr('Cronologie universală · Fotografie 35mm & Dioramă')} · {chapters.length}{' '}
              {chapters.length === 1 ? tr('capitol') : tr('capitole')}
            </small>
            <h1>{renderSplitTitle(section.title)}</h1>
            <p className="wh-hero-subtitle">{section.subtitle}</p>
          </div>

          {heroViews.length > 0 && (
            <figure className="wh-hero-figure">
              {heroViews.length > 1 && (
                <div className="sea-switch wh-hero-switch" role="group" aria-label={tr('Perspectivă vizuală')}>
                  {heroViews.map((view, idx) => (
                    <button
                      key={view.src}
                      type="button"
                      aria-pressed={heroViewIdx === idx}
                      onClick={() => setHeroViewIdx(idx)}
                    >
                      {view.label}
                    </button>
                  ))}
                </div>
              )}
              <div className="wh-hero-frame sea-pair">
                {heroViews.map((view, idx) => (
                  <img
                    key={view.src}
                    src={plateUrl(view.src)}
                    alt={heroViewIdx === idx ? view.alt : ''}
                    aria-hidden={heroViewIdx !== idx}
                    width="1600"
                    height="900"
                    fetchpriority={idx === 0 ? 'high' : undefined}
                  />
                ))}
              </div>
              <figcaption className="wh-hero-caption">
                <span className="sea-legends">
                  {heroViews.map((view, idx) => (
                    <span key={view.src} aria-hidden={heroViewIdx !== idx}>
                      {view.caption}
                    </span>
                  ))}
                </span>
              </figcaption>
            </figure>
          )}
        </header>

        <div className="wh-filters">
          <nav aria-label={tr('Filtrează după capitol')}>
            <span className="wh-filter-label">{tr('Capitol')}</span>
            <button
              type="button"
              aria-pressed={selectedChapterId === 'all'}
              onClick={() => setSelectedChapterId('all')}
            >
              <Layers size={15} />
              {tr('Toate (')}
              {entriesInSelectedCategory.length})
            </button>
            {chapters.map((ch) => {
              const count = chapterCounts.get(ch.id) ?? 0;
              return (
                <button
                  key={ch.id}
                  type="button"
                  aria-pressed={selectedChapterId === ch.id}
                  data-empty={count === 0 ? 'true' : undefined}
                  onClick={() => setSelectedChapterId(ch.id)}
                >
                  {tr('Capitolul')} {ch.number}: {ch.title} ({count})
                </button>
              );
            })}
          </nav>

          <nav aria-label={tr('Filtrează după categorie')}>
            <span className="wh-filter-label">{tr('Categorie')}</span>
            <button
              type="button"
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
            >
              {tr('Toate (')}
              {entriesInSelectedChapter.length})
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
        </div>

        <small className="wh-status" role="status">
          {formatEntryCount(shownEntries.length)} ·{' '}
          {chapterLabel} · {categoryLabel}
        </small>

        <WorldGlobeMap
          entries={shownEntries}
          activeId={activeGeoId}
          focusSeq={globeFocusSeq}
          onSelectEntry={setActiveGeoId}
          onJumpToCard={jumpToCard}
          resolveImage={imagePath}
        />

        {!shownEntries.length && (
          <div className="wh-empty">
            <p>
              {tr('Nu există repere pentru combinația curentă de filtre (')}
              {chapterLabel} · {categoryLabel}).
            </p>
            <button type="button" onClick={resetFilters}>
              {tr('Resetează filtrele')}
            </button>
          </div>
        )}

        {visibleChapters.map((ch) => (
          <section
            key={ch.id}
            className="wh-chapter-section"
            aria-labelledby={`heading-${ch.id}`}
          >
            <div className="wh-chapter-banner">
              <small>
                {tr('Capitolul')} {ch.number}
                {ch.period ? ` · ${ch.period}` : ''}
              </small>
              <h2 id={`heading-${ch.id}`}>{ch.title}</h2>
            </div>

            <div className="wh-cards">
              {ch.shownItems.map((entry) => (
                <WorldHistoryCard
                  key={entry.id}
                  entry={entry}
                  onFocusOnGlobe={focusOnGlobe}
                />
              ))}
            </div>
          </section>
        ))}

        <footer>
          <button type="button" onClick={back}>
            <ArrowLeft size={17} /> Kino Loy
          </button>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            {tr('Sus ↑')}
          </button>
        </footer>
      </div>
    </main>
  );
}
