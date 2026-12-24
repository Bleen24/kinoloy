import { tr, language, localize } from '../i18n';
import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronDown, Globe, Layers, MapPin } from 'lucide-react';
import original from '../data/istoria-lumii.json';
import translations from '../en/istoria-lumii.json';
import Plate from './Plate';
import WorldGlobeMap, { formatCoords, isSymbolicLocation } from './WorldGlobeMap';
import { epochs, epochIdFor, epochCover } from './worldHistoryAtlas';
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

const coverFiles = import.meta.glob('../data/istoria-lumii/hero-*.json', {
  eager: true,
  import: 'default'
});
const coverMetadata = Object.fromEntries(Object.values(coverFiles).map((cover) => [cover.id, cover]));

const epochOptions = [
  { id: 'toate', title: 'Toate epocile', period: 'Întreaga cronologie', items: entries },
  ...epochs.map((epoch) => ({
    ...epoch, items: entries.filter((entry) => epochIdFor(entry) === epoch.id)
  }))
];

function readSelection() {
  // Static HTML keeps the full collection indexable, including all card anchors.
  if (typeof window === 'undefined') return { epochId: 'toate' };
  const hash = window.location.hash.slice(1);
  const card = entries.find((entry) => entry.id === hash);
  if (card) return { epochId: epochIdFor(card), cardId: card.id };
  const epoch = epochOptions.find((option) => hash === 'epoca-' + option.id);
  // The original #epoca-antichitate link follows the default tab.
  return { epochId: epoch?.id ?? 'antichitate-timpurie' };
}

export default function WorldHistory({ back }) {
  const [selection, setSelection] = useState(readSelection);
  const epoch = epochOptions.find((option) => option.id === selection.epochId);
  const epochEntries = epoch.items;
  const [heroViewIdx, setHeroViewIdx] = useState(0);
  const [selectedChapterId, setSelectedChapterId] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeGeoId, setActiveGeoId] = useState(selection.cardId || epochEntries[0]?.id);
  const [globeFocusSeq, setGlobeFocusSeq] = useState(0);

  const resetFilters = () => {
    setSelectedChapterId('all');
    setSelectedCategory('all');
  };

  const changeSelection = (next) => {
    setSelection(next);
    setActiveGeoId(next.cardId || null);
    setHeroViewIdx(0);
    setGlobeFocusSeq(0);
    resetFilters();
  };

  const selectEpoch = (epochId) => {
    const hash = '#epoca-' + epochId;
    if (window.location.hash !== hash) window.history.pushState(null, '', hash);
    changeSelection({ epochId });
  };

  useEffect(() => {
    const followHash = () => changeSelection(readSelection());
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, []);

  useEffect(() => {
    if (!selection.cardId) return;
    const frame = requestAnimationFrame(() => document.getElementById(selection.cardId)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [selection]);

  const heroViews = useMemo(() => {
    const first = epochEntries[0]?.media;
    const cover = epochCover(epoch.id, __HISTORY_COVER_FILES__, coverMetadata, language, tr(epoch.title));
    if (cover) return buildMediaViews(cover, mediaTabs);
    const fallback = epoch.id === 'preistorie' || epoch.id === 'toate' ? section.hero : first;
    return buildMediaViews(fallback, mediaTabs, first);
  }, [epoch, epochEntries]);

  const epochChapters = chapters.filter((ch) => epochEntries.some((e) => e.chapterId === ch.id));
  const epochCategories = categories.filter((cat) => epochEntries.some((e) => e.category === cat));
  const entriesInSelectedChapter = useMemo(
    () => epochEntries.filter((e) => selectedChapterId === 'all' || e.chapterId === selectedChapterId),
    [epochEntries, selectedChapterId]
  );
  const entriesInSelectedCategory = epochEntries.filter(
    (e) => selectedCategory === 'all' || e.category === selectedCategory
  );
  const shownEntries = useMemo(
    () => entriesInSelectedChapter.filter((e) => selectedCategory === 'all' || e.category === selectedCategory),
    [entriesInSelectedChapter, selectedCategory]
  );
  const visibleChapters = epochChapters
    .map((ch) => ({ ...ch, shownItems: shownEntries.filter((e) => e.chapterId === ch.id) }))
    .filter((ch) => ch.shownItems.length);
  const activeChapter = epochChapters.find((ch) => ch.id === selectedChapterId);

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

          <nav className="wh-epochs" aria-label={tr('Filtrează după epocă')}>
            {epochOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={epoch.id === option.id}
                onClick={() => selectEpoch(option.id)}
              >
                <strong>{tr(option.title)}</strong>
                <span>{tr(option.period)}</span>
                <span>{formatEntryCount(option.items.length)}</span>
              </button>
            ))}
          </nav>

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

          {!epochEntries.length && (
            <div className="wh-empty" role="status">
              <h2>{tr(epoch.title)}</h2>
              <p>{tr('Această epocă nu are încă repere.')}</p>
              <button type="button" onClick={() => selectEpoch('toate')}>
                {tr('Toate epocile')}
              </button>
            </div>
          )}
        </header>

        {epochEntries.length > 0 && (
          <>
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
                {epochChapters.map((ch) => {
                  const count = entriesInSelectedCategory.filter((e) => e.chapterId === ch.id).length;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      aria-pressed={selectedChapterId === ch.id}
                      disabled={count === 0}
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
                {epochCategories.map((cat) => {
                  const count = entriesInSelectedChapter.filter((e) => e.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={selectedCategory === cat}
                      disabled={count === 0}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </nav>
            </div>

            <small className="wh-status" role="status">
              {tr(epoch.title)} · {formatEntryCount(shownEntries.length)} ·{' '}
              {chapterLabel} · {categoryLabel}
            </small>

            <WorldGlobeMap
              epochId={epoch.id}
              entries={shownEntries}
              activeId={activeGeoId}
              focusSeq={globeFocusSeq}
              onSelectEntry={setActiveGeoId}
              onJumpToCard={jumpToCard}
              resolveImage={imagePath}
            />
          </>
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
