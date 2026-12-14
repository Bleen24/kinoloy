import React, { useMemo, useState } from 'react';
import {
  Search,
  Users,
  Tv,
  CheckCircle2,
  Circle,
  CheckCheck,
  ChevronDown,
  ChevronUp,
  Play
} from 'lucide-react';
import { MAD_MEN_DATA, SOPRANOS_DATA } from '../data/showsMadMenSopranos';
import { THE_WIRE_DATA, SEVERANCE_DATA, ANDOR_TV_DATA } from '../data/showsWireSeveranceAndor';
import { COLUMBO_DATA } from '../data/showsColumbo';
import { TWILIGHT_ZONE_DATA } from '../data/showsTwilightZone';
import { MOONLIGHTING_DATA, MINDHUNTER_DATA } from '../data/showsMoonlightingMindhunter';
import { BAND_OF_BROTHERS_DATA, TWIN_PEAKS_DATA } from '../data/showsBandOfBrothersTwinPeaks';
import { STAR_TREK_TNG_DATA } from '../data/showsStarTrekTng';
import { SEINFELD_DATA } from '../data/showsSeinfeld';
import { THE_OFFICE_US_DATA } from '../data/showsTheOfficeUs';
import { IMDB_EPISODE_RATINGS } from '../data/imdbRatings';
import ImdbBadge from './ImdbBadge';
import { CLONE_WARS_TV_DATA, REBELS_TV_DATA, MANDALORIAN_DATA } from '../data/showsStarWarsTv';
import { TRUE_DETECTIVE_DATA } from '../data/showsTrueDetective';

import { MASH_DATA, QUANTUM_LEAP_DATA, VEEP_DATA } from '../data/showsMashQuantumLeapVeep';

export const ALL_PRESTIGE_SHOWS = [
  MAD_MEN_DATA,
  SOPRANOS_DATA,
  THE_WIRE_DATA,
  SEVERANCE_DATA,
  TRUE_DETECTIVE_DATA,
  ANDOR_TV_DATA,
  CLONE_WARS_TV_DATA,
  REBELS_TV_DATA,
  MANDALORIAN_DATA,
  STAR_TREK_TNG_DATA,
  SEINFELD_DATA,
  THE_OFFICE_US_DATA,
  TWIN_PEAKS_DATA,
  MINDHUNTER_DATA,
  BAND_OF_BROTHERS_DATA,
  MOONLIGHTING_DATA,
  COLUMBO_DATA,
  TWILIGHT_ZONE_DATA,
  MASH_DATA,
  QUANTUM_LEAP_DATA,
  VEEP_DATA
];

function SeriesPrint({ show }) {
  const preview = React.useRef(null);
  const src = `/prints/${show.id}.webp`;
  return (
    <>
      <button type="button" className="series-print"
        aria-label={`Enlarge ${show.title} artwork`}
        onClick={() => preview.current.showModal()}>
        <img src={src} alt="" width="600" height="840" loading="lazy" />
        <span>{show.title}</span>
      </button>
      <dialog className="print-preview" ref={preview} aria-label={show.title}
        onClick={() => preview.current.close()}>
        <img src={src} alt={show.title} loading="lazy" />
        <button type="button" aria-label="Close artwork">×</button>
      </dialog>
    </>
  );
}

function SingleSeriesCard({ show, watchedTv, toggleWatchedTv, markSeasonWatched, isSingleShow }) {
  const [selectedSeason, setSelectedSeason] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [epSearch, setEpSearch] = useState('');
  const [showAllCharacters, setShowAllCharacters] = useState(true);
  const [collapsedSeasons, setCollapsedSeasons] = useState(() => {
    const initial = {};
    show.seasons.forEach((s, idx) => {
      if (!isSingleShow || idx > 0) {
        initial[s.season] = true;
      }
    });
    return initial;
  });

  const allEpisodes = useMemo(
    () =>
      show.seasons.flatMap((s) =>
        s.episodes.map((e) => ({
          ...e,
          fullId: `${show.id}:${e.code}`,
          seasonNum: s.season,
          seasonTitle: s.title
        }))
      ),
    [show]
  );

  const watchedCount = useMemo(
    () => allEpisodes.filter((e) => watchedTv[e.fullId]).length,
    [allEpisodes, watchedTv]
  );
  const pct = Math.round((watchedCount / Math.max(1, allEpisodes.length)) * 100);

  const nextUp = useMemo(
    () => allEpisodes.find((e) => !watchedTv[e.fullId]) || null,
    [allEpisodes, watchedTv]
  );

  const getInitials = (name) =>
    name
      .replace(/\(.*\)/, '')
      .replace(/".*"/, '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

  const toggleSeasonCollapse = (sNum) => {
    setCollapsedSeasons((prev) => ({ ...prev, [sNum]: !prev[sNum] }));
  };

  return (
    <section
      className="controls-panel"
      style={{
        padding: '1.6rem',
        marginBottom: '2.2rem',
        borderColor: `color-mix(in srgb, ${show.accent} 42%, var(--border-subtle))`
      }}
    >
      {/* 1. SERIES HEADER */}
      <div style={{ display: 'flex', gap: '1.4rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <SeriesPrint show={show} />

        <div style={{ flex: 1, minWidth: 'min(260px, 100%)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.45rem' }}>
                <span
                  className="year-badge"
                  style={{
                    borderColor: `color-mix(in srgb, ${show.accent} 55%, transparent)`,
                    color: 'var(--text-strong)',
                    background: `color-mix(in srgb, ${show.accent} 16%, transparent)`
                  }}
                >
                  <Tv size={13} /> {show.network} • {show.years}
                </span>
                <span className="mini-entity-pill">
                  {show.seasonsCount} Seasons • {allEpisodes.length} Episodes
                </span>
                <span className="mini-entity-pill">Created by {show.creator}</span>
              </div>

              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>
                {show.title}
              </h2>
              <div style={{ fontSize: '0.92rem', color: show.accent, fontWeight: 600, marginTop: '0.15rem' }}>
                {show.tagline}
              </div>
            </div>

            {/* Watch Progress Box */}
            <div
              style={{
                minWidth: '220px',
                background: 'var(--bg-inset)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '12px',
                padding: '0.8rem 1rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.35rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Watched Progress</span>
                <strong style={{ color: 'var(--text-strong)', fontFamily: 'var(--font-display)' }}>
                  {watchedCount}/{allEpisodes.length} ({pct}%)
                </strong>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'color-mix(in srgb, var(--text-muted) 22%, transparent)', borderRadius: '999px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    background: `linear-gradient(90deg, ${show.accent}, var(--saber-green))`
                  }}
                />
              </div>
              {nextUp && (
                <div style={{ marginTop: '0.55rem', fontSize: '0.76rem', color: 'var(--text-body-bright)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                  <span>
                    <Play size={10} color={show.accent} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                    Next: <strong>{nextUp.code}</strong>
                  </span>
                  <button
                    type="button"
                    className="mini-entity-pill"
                    style={{ cursor: 'pointer', borderColor: 'var(--saber-green)', color: 'var(--saber-green-text)' }}
                    onClick={() => toggleWatchedTv(nextUp.fullId)}
                  >
                    Mark Watched
                  </button>
                </div>
              )}
            </div>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', marginTop: '0.75rem', maxWidth: '95ch' }}>
            {show.overview}
          </p>
          {show.episodeSource && (
            <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.6rem' }}>
              Episode guide adapted from <a style={{ color: show.accent }} href={show.episodeSource}>TVmaze</a>
              {' · '}<a style={{ color: show.accent }} href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
              {' · '}IMDb episode numbering
            </p>
          )}
        </div>
      </div>

      {/* 2. CHARACTER PRESENTATION AT THE TOP OF EACH SERIES CARD */}
      <div
        style={{
          marginTop: '1.35rem',
          paddingTop: '1.2rem',
          borderTop: '1px solid var(--border-subtle)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.08rem',
              color: 'var(--text-strong)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem'
            }}
          >
            <Users size={18} color={show.accent} />
            Key Characters & Cast ({show.characters.length})
          </h3>

          <button
            type="button"
            className="filter-chip"
            onClick={() => setShowAllCharacters(!showAllCharacters)}
          >
            {showAllCharacters ? 'Hide Character Bios' : 'Show Character Bios'}
          </button>
        </div>

        {showAllCharacters && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))',
              gap: '0.85rem'
            }}
          >
            {show.characters.map((ch) => (
              <div
                key={ch.name}
                style={{
                  background: 'var(--bg-inset)',
                  border: '1px solid var(--border-subtle)',
                  borderLeft: `3px solid ${show.accent}`,
                  borderRadius: '11px',
                  padding: '0.9rem 1rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.45rem' }}>
                  <div
                    className="entity-avatar"
                    style={{
                      '--accent': show.accent,
                      width: '38px',
                      height: '38px',
                      fontSize: '0.82rem',
                      borderRadius: '9px'
                    }}
                  >
                    {getInitials(ch.name)}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.96rem', color: 'var(--text-strong)', lineHeight: 1.2 }}>
                      {ch.name}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: show.accent, fontWeight: 600 }}>
                      {ch.role} • <span style={{ color: 'var(--text-muted)' }}>{ch.actor}</span>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {ch.bio}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. EPISODE SYNOPSES CONTROLS & SEASON LIST */}
      <div
        style={{
          marginTop: '1.4rem',
          paddingTop: '1.2rem',
          borderTop: '1px solid var(--border-subtle)'
        }}
      >
        <div className="controls-row" style={{ marginBottom: '0.85rem' }}>
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              className="search-input"
              placeholder={`Search all ${allEpisodes.length} ${show.title} episodes by title, code (e.g. S01E01), character, or plot...`}
              value={epSearch}
              onChange={(e) => setEpSearch(e.target.value)}
            />
          </div>

          <div className="chip-group">
            {[
              { id: 'all', label: 'All' },
              { id: 'unwatched', label: 'Unwatched' },
              { id: 'watched', label: 'Watched' }
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                className={`filter-chip ${statusFilter === st.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(st.id)}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="chip-group" style={{ marginBottom: '1rem' }}>
          <button
            type="button"
            className={`filter-chip ${selectedSeason === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedSeason('all')}
          >
            All Seasons ({show.seasons.length})
          </button>
          {show.seasons.map((s) => (
            <button
              key={s.season}
              type="button"
              className={`filter-chip ${selectedSeason === s.season ? 'active' : ''}`}
              onClick={() => {
                setSelectedSeason(s.season);
                setCollapsedSeasons((prev) => ({ ...prev, [s.season]: false }));
              }}
            >
              {s.chipLabel || `Season ${s.season} (${s.episodes.length})`}
            </button>
          ))}
          <button
            type="button"
            className="filter-chip"
            onClick={() => {
              const anyCollapsed = show.seasons.some((s) => collapsedSeasons[s.season]);
              const next = {};
              show.seasons.forEach((s) => {
                next[s.season] = !anyCollapsed;
              });
              setCollapsedSeasons(next);
            }}
          >
            {show.seasons.some((s) => collapsedSeasons[s.season])
              ? 'Expand All Seasons'
              : 'Collapse All Seasons'}
          </button>
        </div>

        {/* Seasons & Episodes */}
        {show.seasons
          .filter((s) => selectedSeason === 'all' || s.season === selectedSeason)
          .map((seasonObj) => {
            const q = epSearch.trim().toLowerCase();
            const visibleEps = seasonObj.episodes.filter((ep) => {
              const fullId = `${show.id}:${ep.code}`;
              const isW = Boolean(watchedTv[fullId]);
              if (statusFilter === 'watched' && !isW) return false;
              if (statusFilter === 'unwatched' && isW) return false;
              if (q) {
                const hay = `${ep.code} ${ep.title} ${ep.synopsis}`.toLowerCase();
                if (!hay.includes(q)) return false;
              }
              return true;
            });

            if (visibleEps.length === 0) return null;

            const seasonIds = seasonObj.episodes.map((e) => `${show.id}:${e.code}`);
            const seasonDoneCount = seasonIds.filter((id) => watchedTv[id]).length;
            const allSeasonDone = seasonDoneCount === seasonIds.length;
            const isCollapsed =
              !q && selectedSeason === 'all' && Boolean(collapsedSeasons[seasonObj.season]);

            return (
              <div key={seasonObj.season} className="cw-arc-card">
                <div
                  className="cw-arc-header"
                  onClick={() => toggleSeasonCollapse(seasonObj.season)}
                >
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="year-badge" style={{ borderColor: show.accent }}>
                        {seasonObj.year}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {seasonDoneCount}/{seasonObj.episodes.length} watched
                      </span>
                    </div>
                    <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.08rem', color: 'var(--text-strong)', marginTop: '0.3rem' }}>
                      {seasonObj.title}
                    </h4>
                    {seasonObj.summary && (
                      <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginTop: '0.18rem' }}>
                        {seasonObj.summary}
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className={`watch-btn ${allSeasonDone ? 'watched' : ''}`}
                      onClick={() => markSeasonWatched(seasonIds, !allSeasonDone)}
                    >
                      <CheckCheck size={15} />
                      {allSeasonDone ? 'Season Completed' : 'Mark Season'}
                    </button>
                    <button
                      type="button"
                      className="watch-btn"
                      onClick={() => toggleSeasonCollapse(seasonObj.season)}
                      aria-label="Toggle season episodes"
                    >
                      {isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                    </button>
                  </div>
                </div>

                {!isCollapsed && (
                  <div>
                    {visibleEps.map((ep) => {
                      const fullId = `${show.id}:${ep.code}`;
                      const isW = Boolean(watchedTv[fullId]);
                      return (
                        <div key={ep.code} className={`cw-episode-row ${isW ? 'watched' : ''}`}>
                          <div className="cw-order-num">#{ep.ep}</div>
                          <div className="cw-code-badge" style={{ borderColor: `color-mix(in srgb, ${show.accent} 45%, transparent)` }}>
                            {ep.code}
                          </div>
                          <div>
                            <strong style={{ color: 'var(--text-strong)', fontSize: '0.96rem' }}>
                              {ep.title}
                            </strong>
                            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.15rem', lineHeight: 1.55 }}>
                              {ep.synopsis}
                            </div>
                          </div>
                          <div className="cw-episode-actions">
                            {IMDB_EPISODE_RATINGS[fullId] && (
                              <a
                                className="imdb-badge"
                                href={`https://www.imdb.com/title/${IMDB_EPISODE_RATINGS[fullId][2]}/`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`Nota IMDb: ${IMDB_EPISODE_RATINGS[fullId][0].toFixed(1)}/10 din ${IMDB_EPISODE_RATINGS[fullId][1].toLocaleString('ro-RO')} voturi`}
                              >
                                <span className="imdb-badge-logo">IMDb</span>
                                <span className="imdb-badge-score">★ {IMDB_EPISODE_RATINGS[fullId][0].toFixed(1)}</span>
                              </a>
                            )}
                            <button
                              type="button"
                              className={`watch-btn ${isW ? 'watched' : ''}`}
                              onClick={() => toggleWatchedTv(fullId)}
                            >
                              {isW ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                              {isW ? 'Watched' : 'Watch'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </section>
  );
}

const TOP_EPISODES = (() => {
  const seen = new Set();
  const list = [];
  for (const show of ALL_PRESTIGE_SHOWS) {
    for (const season of show.seasons) {
      for (const ep of season.episodes) {
        const fullId = `${show.id}:${ep.code}`;
        const rating = IMDB_EPISODE_RATINGS[fullId];
        if (!rating || seen.has(rating[2])) continue;
        seen.add(rating[2]);
        list.push({ show, ep, fullId, rating });
      }
    }
  }
  return list.sort((a, b) => b.rating[0] - a.rating[0] || b.rating[1] - a.rating[1]).slice(0, 100);
})();

function TopEpisodesList({ watchedTv, toggleWatchedTv, onOpenShow }) {
  return (
    <section className="cw-arc-card">
      <div style={{ padding: '1.1rem 1.25rem' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.74rem', fontWeight: 700, color: '#f5c518', letterSpacing: '0.06em' }}>
          TOP 100 // IMDb EPISODE RATINGS
        </div>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--text-strong)', marginTop: '0.2rem' }}>
          The 100 highest-rated episodes across all {ALL_PRESTIGE_SHOWS.length} series
        </h3>
        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
          Ranked by IMDb rating, ties broken by number of votes. Two-part episodes that IMDb rates as one count once.
        </div>
      </div>
      {TOP_EPISODES.map(({ show, ep, fullId, rating }, i) => {
        const isW = Boolean(watchedTv[fullId]);
        return (
          <div key={fullId} className={`cw-episode-row ${isW ? 'watched' : ''}`}>
            <div className="cw-order-num" style={{ color: i < 10 ? '#f5c518' : undefined }}>#{i + 1}</div>
            <div className="cw-code-badge" style={{ borderColor: `color-mix(in srgb, ${show.accent} 45%, transparent)` }}>
              {ep.code}
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenShow(show.id)}
                style={{ display: 'block', textAlign: 'left', background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: show.accent, fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.03em', textTransform: 'uppercase' }}
              >
                {show.title}
              </button>
              <strong style={{ display: 'block', color: 'var(--text-strong)', fontSize: '0.96rem' }}>{ep.title}</strong>
              <div className="top-ep-synopsis">{ep.synopsis}</div>
            </div>
            <div className="cw-episode-actions">
              <ImdbBadge rating={rating} />
              <button
                type="button"
                className={`watch-btn ${isW ? 'watched' : ''}`}
                onClick={() => toggleWatchedTv(fullId)}
              >
                {isW ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                {isW ? 'Watched' : 'Watch'}
              </button>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default function PrestigeSeriesView({
  initialShowId = 'all',
  watchedTv,
  toggleWatchedTv,
  markSeasonWatched
}) {
  const [activeShowFilter, setActiveShowFilter] = useState(initialShowId);

  const totalAllEpisodes = useMemo(
    () => ALL_PRESTIGE_SHOWS.reduce((sum, s) => sum + s.episodesCount, 0),
    []
  );

  const visibleShows = useMemo(() => {
    if (activeShowFilter === 'all') return ALL_PRESTIGE_SHOWS;
    return ALL_PRESTIGE_SHOWS.filter((s) => s.id === activeShowFilter);
  }, [activeShowFilter]);

  return (
    <div>
      {/* Series Selector Bar */}
      <div className="controls-panel" style={{ marginBottom: '1.5rem' }}>
        <div className="controls-row">
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.74rem', fontWeight: 700, color: 'var(--rebel-orange-text)', letterSpacing: '0.06em' }}>
              TELEVISION ARCHIVE // CHARACTERS & COMPLETE EPISODE SYNOPSES
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', color: 'var(--text-strong)', marginTop: '0.15rem' }}>
              Essential Series: Character Dossiers & Every Episode Synopsis
            </h2>
          </div>

          <div className="chip-group mobile-scroll-chips">
            <button
              type="button"
              className={`filter-chip ${activeShowFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveShowFilter('all')}
            >
              All {ALL_PRESTIGE_SHOWS.length} Series ({totalAllEpisodes} Episodes)
            </button>
            <button
              type="button"
              className={`filter-chip ${activeShowFilter === 'top-100' ? 'active' : ''}`}
              onClick={() => setActiveShowFilter('top-100')}
              style={
                activeShowFilter === 'top-100'
                  ? { borderColor: '#f5c518', background: 'color-mix(in srgb, #f5c518 18%, var(--bg-elevated))' }
                  : { borderColor: 'color-mix(in srgb, #f5c518 45%, transparent)' }
              }
            >
              ★ Top 100 IMDb
            </button>
            {ALL_PRESTIGE_SHOWS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`filter-chip ${activeShowFilter === s.id ? 'active' : ''}`}
                onClick={() => setActiveShowFilter(s.id)}
                style={
                  activeShowFilter === s.id
                    ? { borderColor: s.accent, background: `color-mix(in srgb, ${s.accent} 18%, var(--bg-elevated))` }
                    : undefined
                }
              >
                {s.title} ({s.episodesCount})
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeShowFilter === 'top-100' && (
        <TopEpisodesList watchedTv={watchedTv} toggleWatchedTv={toggleWatchedTv} onOpenShow={(id) => { setActiveShowFilter(id); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
      )}

      {visibleShows.map((show) => (
        <SingleSeriesCard
          key={`${show.id}-${visibleShows.length === 1 ? 'single' : 'multi'}`}
          show={show}
          watchedTv={watchedTv}
          toggleWatchedTv={toggleWatchedTv}
          markSeasonWatched={markSeasonWatched}
          isSingleShow={visibleShows.length === 1}
        />
      ))}
    </div>
  );
}
