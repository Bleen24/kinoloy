import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Search,
  Star,
  ChevronDown,
  ChevronUp,
  Play,
  Sparkles,
  CheckCheck
} from 'lucide-react';
import { CLONE_WARS_ARCS, ALL_CLONE_WARS_EPISODES } from '../data/cloneWarsChronology';
import ImdbBadge from './ImdbBadge';
import { IMDB_SW_EPISODE_RATINGS } from '../data/imdbStarWarsRatings';

export default function CloneWarsGuideView({
  watchedCw,
  toggleWatchedCw,
  markArcWatched
}) {
  const [onlyEssential, setOnlyEssential] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState('arcs');
  const [search, setSearch] = useState('');
  const [collapsedArcs, setCollapsedArcs] = useState({});

  const totalCount = ALL_CLONE_WARS_EPISODES.length;
  const watchedCount = useMemo(
    () => ALL_CLONE_WARS_EPISODES.filter((ep) => watchedCw[ep.code]).length,
    [watchedCw]
  );
  const progressPct = Math.round((watchedCount / totalCount) * 100);

  const nextEpisode = useMemo(() => {
    const pool = onlyEssential
      ? ALL_CLONE_WARS_EPISODES.filter((ep) => ep.isEssential)
      : ALL_CLONE_WARS_EPISODES;
    return pool.find((ep) => !watchedCw[ep.code]) || null;
  }, [watchedCw, onlyEssential]);

  const filterEpisode = (ep) => {
    if (onlyEssential && !ep.isEssential) return false;
    const isW = Boolean(watchedCw[ep.code]);
    if (statusFilter === 'watched' && !isW) return false;
    if (statusFilter === 'unwatched' && isW) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const hay = `${ep.order} ${ep.code} ${ep.title} ${ep.noteRo} ${ep.arcTitleRo || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  };

  const toggleArcCollapse = (arcId) => {
    setCollapsedArcs((prev) => ({ ...prev, [arcId]: !prev[arcId] }));
  };

  return (
    <div>
      {/* Clone Wars Chronological Overview & Next Up */}
      <div
        className="controls-panel"
        style={{
          borderColor: 'color-mix(in srgb, var(--holo-cyan) 42%, var(--border-subtle))'
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.74rem', fontWeight: 700, color: 'var(--holo-cyan)', letterSpacing: '0.06em' }}>
              OFFICIAL STARWARS.COM CHRONOLOGICAL ORDER (22 BBY → 19 BBY)
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.45rem', color: 'var(--text-strong)', marginTop: '0.25rem' }}>
              Star Wars: The Clone Wars Complete Guide (134 Entries)
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.45rem' }}>
              Produced as an anthology, the series aired out of chronological sequence across Seasons 1–7. The true story begins with <strong>Season 2 Ep. 16</strong>, followed by <strong>Season 1 Ep. 16</strong>, then the <strong>2008 Theatrical Film</strong>, and then Domino Squad’s training in <strong>Season 3 Ep. 1</strong>!
            </p>
          </div>

          {/* Progress & Next Episode To Watch */}
          <div
            style={{
              background: 'var(--bg-inset)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '14px',
              padding: '1.1rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                Your Clone Wars Progress
              </span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: 'var(--holo-cyan-text)', fontWeight: 700 }}>
                {watchedCount} / {totalCount} ({progressPct}%)
              </span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'color-mix(in srgb, var(--text-muted) 20%, transparent)', borderRadius: '999px', overflow: 'hidden', marginBottom: '0.9rem' }}>
              <div
                style={{
                  width: `${progressPct}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--holo-cyan), var(--saber-green))',
                  transition: 'width 0.3s ease'
                }}
              />
            </div>

            {nextEpisode ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--saber-gold-text)', fontWeight: 700 }}>
                    <Play size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    Next Up (#{nextEpisode.order})
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-strong)' }}>
                    [{nextEpisode.code}] {nextEpisode.title}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {nextEpisode.arcTitleRo}
                  </div>
                </div>
                <button
                  type="button"
                  className="watch-btn"
                  style={{ borderColor: 'var(--saber-green)', color: 'var(--saber-green-text)' }}
                  onClick={() => toggleWatchedCw(nextEpisode.code)}
                >
                  <CheckCircle2 size={15} /> Mark Watched
                </button>
              </div>
            ) : (
              <div style={{ color: 'var(--saber-green-text)', fontSize: '0.9rem', fontWeight: 600 }}>
                All episodes in this selection completed! May the Force be with you.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="controls-panel">
        <div className="controls-row">
          <div className="search-box">
            <Search size={17} />
            <input
              type="text"
              className="search-input"
              placeholder="Search by episode code (e.g. S3E01, S5E16, S7E10), title, or topic (e.g. Umbara, Fives, Maul, Mortis, Saw)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="chip-group">
            <button
              type="button"
              className={`filter-chip ${onlyEssential ? 'active' : ''}`}
              onClick={() => setOnlyEssential(!onlyEssential)}
            >
              <Star size={14} color="var(--saber-gold)" />
              Essential Episodes Only (No Filler)
            </button>

            {[
              { id: 'arcs', label: 'Grouped by 14 Story Arcs' },
              { id: 'flat', label: 'Continuous List (#1 → #134)' }
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                className={`filter-chip ${viewMode === v.id ? 'active' : ''}`}
                onClick={() => setViewMode(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div className="controls-row">
          <div className="chip-group">
            {[
              { id: 'all', label: 'All Episodes' },
              { id: 'unwatched', label: 'Unwatched Only' },
              { id: 'watched', label: 'Watched Only' }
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
      </div>

      {/* Arcs View or Continuous List View */}
      {viewMode === 'arcs' ? (
        <div>
          {CLONE_WARS_ARCS.map((arc) => {
            const visibleEps = arc.episodes
              .map((ep) => ({
                ...ep,
                isEssential: Boolean(arc.essential || ep.essentialEp || ep.isFilm),
                arcTitleRo: arc.titleRo
              }))
              .filter(filterEpisode);

            if (visibleEps.length === 0) return null;

            const arcAllCodes = arc.episodes.map((e) => e.code);
            const arcWatchedCount = arcAllCodes.filter((c) => watchedCw[c]).length;
            const allArcWatched = arcWatchedCount === arcAllCodes.length;
            const isCollapsed = Boolean(collapsedArcs[arc.id]);

            return (
              <div key={arc.id} className="cw-arc-card">
                <div className="cw-arc-header" onClick={() => toggleArcCollapse(arc.id)}>
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="year-badge">{arc.year}</span>
                      {arc.essential && (
                        <span className="essential-badge">
                          <Star size={11} /> Essential Canon Arc
                        </span>
                      )}
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {arcWatchedCount}/{arc.episodes.length} watched
                      </span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: 'var(--text-strong)', marginTop: '0.4rem' }}>
                      {arc.titleRo}
                    </h3>
                    <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      {arc.noteRo}
                    </p>
                    {arc.bonusTieIn && (
                      <div
                        style={{
                          marginTop: '0.45rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.24rem 0.65rem',
                          borderRadius: '6px',
                          background: 'color-mix(in srgb, var(--purple-mace) 14%, transparent)',
                          border: '1px solid color-mix(in srgb, var(--purple-mace) 40%, transparent)',
                          color: 'var(--text-strong)',
                          fontSize: '0.76rem'
                        }}
                      >
                        <Sparkles size={12} color="var(--purple-mace)" /> {arc.bonusTieIn}
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }} onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className={`watch-btn ${allArcWatched ? 'watched' : ''}`}
                      onClick={() => markArcWatched(arcAllCodes, !allArcWatched)}
                    >
                      <CheckCheck size={15} />
                      {allArcWatched ? 'Arc Completed' : 'Mark Entire Arc'}
                    </button>
                    <button
                      type="button"
                      className="watch-btn"
                      onClick={() => toggleArcCollapse(arc.id)}
                      aria-label="Collapse or expand"
                    >
                      {isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                    </button>
                  </div>
                </div>

                {!isCollapsed && (
                  <div>
                    {visibleEps.map((ep) => {
                      const isWatched = Boolean(watchedCw[ep.code]);
                      return (
                        <div key={ep.code} className={`cw-episode-row ${isWatched ? 'watched' : ''}`}>
                          <div className="cw-order-num">#{ep.order}</div>
                          <div className={`cw-code-badge ${ep.isFilm ? 'film-special' : ''}`}>
                            {ep.code}
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                              <strong style={{ color: 'var(--text-strong)', fontSize: '0.95rem' }}>{ep.title}</strong>
                              {(ep.essentialEp || ep.isFilm) && (
                                <span className="essential-badge" style={{ padding: '0.08rem 0.42rem', fontSize: '0.68rem' }}>
                                  Key Episode
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
                              {ep.noteRo}
                            </div>
                          </div>
                          <div className="cw-episode-actions">
                            <ImdbBadge rating={IMDB_SW_EPISODE_RATINGS[`cw:${ep.code}`]} />
                            <button
                              type="button"
                              className={`watch-btn ${isWatched ? 'watched' : ''}`}
                              onClick={() => toggleWatchedCw(ep.code)}
                            >
                              {isWatched ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                              {isWatched ? 'Watched' : 'Watch'}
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
      ) : (
        <div className="cw-arc-card">
          {ALL_CLONE_WARS_EPISODES.filter(filterEpisode).map((ep) => {
            const isWatched = Boolean(watchedCw[ep.code]);
            return (
              <div key={ep.code} className={`cw-episode-row ${isWatched ? 'watched' : ''}`}>
                <div className="cw-order-num">#{ep.order}</div>
                <div className={`cw-code-badge ${ep.isFilm ? 'film-special' : ''}`}>
                  {ep.code}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <strong style={{ color: 'var(--text-strong)', fontSize: '0.95rem' }}>{ep.title}</strong>
                    <span style={{ fontSize: '0.73rem', color: 'var(--holo-cyan-text)' }}>({ep.arcTitleRo})</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{ep.noteRo}</div>
                </div>
                <div className="cw-episode-actions">
                  <ImdbBadge rating={IMDB_SW_EPISODE_RATINGS[`cw:${ep.code}`]} />
                  <button
                    type="button"
                    className={`watch-btn ${isWatched ? 'watched' : ''}`}
                    onClick={() => toggleWatchedCw(ep.code)}
                  >
                    {isWatched ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                    {isWatched ? 'Watched' : 'Watch'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
