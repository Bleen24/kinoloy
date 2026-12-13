import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  CheckCheck,
  Search,
  Star,
  Play,
  Layers,
  Flame,
  Sparkles
} from 'lucide-react';
import {
  ANDOR_ARCS,
  REBELS_ARCS,
  ALL_ANDOR_EPISODES,
  ALL_REBELS_EPISODES,
  REBELLION_INTERLEAVED_STEPS
} from '../data/andorRebelsChronology';
import ImdbBadge from './ImdbBadge';
import { IMDB_SW_EPISODE_RATINGS } from '../data/imdbStarWarsRatings';

export default function RebellionGuideView({
  watchedEpisodes,
  toggleWatchedEpisode,
  markArcWatched,
  initialSubTab = 'interleaved'
}) {
  const [subTab, setSubTab] = useState(initialSubTab);
  const [onlyEssential, setOnlyEssential] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  const andorWatched = useMemo(
    () => ALL_ANDOR_EPISODES.filter((ep) => watchedEpisodes[ep.code]).length,
    [watchedEpisodes]
  );
  const rebelsWatched = useMemo(
    () => ALL_REBELS_EPISODES.filter((ep) => watchedEpisodes[ep.code]).length,
    [watchedEpisodes]
  );

  const activeArcs = subTab === 'andor' ? ANDOR_ARCS : REBELS_ARCS;
  const activeAllEps = subTab === 'andor' ? ALL_ANDOR_EPISODES : ALL_REBELS_EPISODES;

  const nextEpisode = useMemo(() => {
    if (subTab === 'interleaved') return null;
    const pool =
      subTab === 'rebels' && onlyEssential
        ? activeAllEps.filter((e) => e.isEssential)
        : activeAllEps;
    return pool.find((e) => !watchedEpisodes[e.code]) || null;
  }, [subTab, onlyEssential, activeAllEps, watchedEpisodes]);

  const filterEpisode = (ep) => {
    if (subTab === 'rebels' && onlyEssential && !ep.isEssential) return false;
    const isW = Boolean(watchedEpisodes[ep.code]);
    if (statusFilter === 'watched' && !isW) return false;
    if (statusFilter === 'unwatched' && isW) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const hay = `${ep.order} ${ep.code} ${ep.title} ${ep.noteRo}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  };

  return (
    <div>
      {/* Header & Mode Switcher */}
      <div
        className="controls-panel"
        style={{
          background: 'var(--bg-panel)',
          borderColor: 'rgba(249, 115, 22, 0.45)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1.25rem', flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '760px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.74rem', color: 'var(--rebel-orange-text)', letterSpacing: '0.14em' }}>
              BIRTH OF THE REBEL ALLIANCE // 5 BBY → 0 BBY
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.45rem', color: 'var(--text-strong)', marginTop: '0.25rem' }}>
              Andor (S1–S2) + Star Wars Rebels (S1–S4) → Rogue One Chronology
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
              <em>Andor</em> and <em>Star Wars Rebels</em> span the exact same five-year window (5 BBY – 1 BBY) from two complementary angles: covert political espionage (Luthen, Cassian, Mon Mothma, ISB) and Outer Rim military-Jedi resistance (Hera, Kanan, Ezra, Sabine, Ahsoka, Thrawn). In <strong>2 BBY</strong>, the two shows intersect directly during Mon Mothma’s escape from the Imperial Senate!
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div className="kpi-card" style={{ minWidth: '145px' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--rebel-orange-text)', fontWeight: 700 }}>ANDOR (S1–S2)</div>
              <div className="kpi-value" style={{ fontSize: '1.2rem' }}>
                {andorWatched} / {ALL_ANDOR_EPISODES.length}
              </div>
              <div className="kpi-label">episodes watched</div>
            </div>
            <div className="kpi-card" style={{ minWidth: '145px' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--purple-mace)', fontWeight: 700 }}>REBELS (S1–S4)</div>
              <div className="kpi-value" style={{ fontSize: '1.2rem' }}>
                {rebelsWatched} / {ALL_REBELS_EPISODES.length}
              </div>
              <div className="kpi-label">episodes watched</div>
            </div>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="chip-group" style={{ marginTop: '0.4rem' }}>
          <button
            type="button"
            className={`filter-chip ${subTab === 'interleaved' ? 'active' : ''}`}
            onClick={() => setSubTab('interleaved')}
            style={subTab === 'interleaved' ? { borderColor: '#fb923c', background: 'rgba(249, 115, 22, 0.22)' } : undefined}
          >
            <Layers size={15} /> 1. Interleaved Year-by-Year Order (Andor + Rebels + Rogue One)
          </button>
          <button
            type="button"
            className={`filter-chip ${subTab === 'andor' ? 'active' : ''}`}
            onClick={() => setSubTab('andor')}
          >
            <Flame size={15} /> 2. Andor Episode Guide (24 eps)
          </button>
          <button
            type="button"
            className={`filter-chip ${subTab === 'rebels' ? 'active' : ''}`}
            onClick={() => setSubTab('rebels')}
          >
            <Sparkles size={15} /> 3. Star Wars Rebels Episode Guide (75 eps)
          </button>
        </div>
      </div>

      {/* Mode 1: Interleaved Master Chronology */}
      {subTab === 'interleaved' && (
        <div className="timeline-wrapper">
          {REBELLION_INTERLEAVED_STEPS.map((st) => (
            <div key={st.step} className="timeline-item">
              <div className="timeline-node" style={{ '--node-color': st.badgeColor }} />
              <div className="media-card" style={{ cursor: 'default' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span className="year-badge" style={{ borderColor: st.badgeColor, color: 'var(--text-strong)' }}>
                      Step #{st.step} • {st.year}
                    </span>
                    <span
                      className="type-badge"
                      style={{
                        background: `color-mix(in srgb, ${st.badgeColor} 18%, transparent)`,
                        border: `1px solid ${st.badgeColor}`,
                        color: 'var(--text-strong)'
                      }}
                    >
                      {st.series}
                    </span>
                  </div>

                  {st.series !== 'Rogue One' && (
                    <button
                      type="button"
                      className="watch-btn"
                      onClick={() => setSubTab(st.series === 'Andor' ? 'andor' : 'rebels')}
                    >
                      View {st.series} Episodes →
                    </button>
                  )}
                </div>

                <h3 className="media-title" style={{ fontSize: '1.12rem' }}>{st.range}</h3>
                <p className="media-synopsis">{st.whyRo}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Mode 2 & 3: Andor or Rebels Episode Tracker */}
      {subTab !== 'interleaved' && (
        <div>
          <div className="controls-panel">
            <div className="controls-row">
              <div className="search-box">
                <Search size={17} />
                <input
                  type="text"
                  className="search-input"
                  placeholder={
                    subTab === 'andor'
                      ? 'Search Andor episodes (e.g. Aldhani, Narkina 5, Kino Loy, Ghorman, Mon Mothma, Luthen)...'
                      : 'Search Rebels episodes (e.g. Malachor, Thrawn, Twin Suns, Darksaber, World Between Worlds)...'
                  }
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="chip-group">
                {subTab === 'rebels' && (
                  <button
                    type="button"
                    className={`filter-chip ${onlyEssential ? 'active' : ''}`}
                    onClick={() => setOnlyEssential(!onlyEssential)}
                    style={onlyEssential ? { borderColor: '#f59e0b', background: 'rgba(245, 158, 11, 0.2)' } : undefined}
                  >
                    <Star size={14} color="#fbbf24" />
                    Essential Rebels Episodes Only (42 eps)
                  </button>
                )}
                {[
                  { id: 'all', label: 'All' },
                  { id: 'unwatched', label: 'Unwatched' },
                  { id: 'watched', label: 'Watched' }
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`filter-chip ${statusFilter === s.id ? 'active' : ''}`}
                    onClick={() => setStatusFilter(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {nextEpisode && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  background: 'var(--bg-inset)',
                  border: '1px solid rgba(56, 189, 248, 0.35)'
                }}
              >
                <div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--saber-gold-text)', fontWeight: 700, textTransform: 'uppercase' }}>
                    <Play size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    Next Episode Up (#{nextEpisode.order}):{' '}
                  </span>
                  <strong style={{ color: 'var(--text-strong)', marginLeft: 6 }}>
                    [{nextEpisode.code.replace('AND-', '').replace('REB-', '')}] {nextEpisode.title}
                  </strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: 8 }}>
                    ({nextEpisode.year})
                  </span>
                </div>
                <button
                  type="button"
                  className="watch-btn"
                  style={{ borderColor: '#10b981', color: 'var(--saber-green-text)' }}
                  onClick={() => toggleWatchedEpisode(nextEpisode.code)}
                >
                  <CheckCircle2 size={15} /> Mark Watched
                </button>
              </div>
            )}
          </div>

          {activeArcs.map((arc) => {
            const visibleEps = arc.episodes
              .map((ep) => ({
                ...ep,
                isEssential: subTab === 'andor' ? true : Boolean(ep.essentialEp)
              }))
              .filter(filterEpisode);

            if (visibleEps.length === 0) return null;

            const arcCodes = arc.episodes.map((e) => e.code);
            const arcDoneCount = arcCodes.filter((c) => watchedEpisodes[c]).length;
            const isAllDone = arcDoneCount === arcCodes.length;

            return (
              <div key={arc.id} className="cw-arc-card">
                <div className="cw-arc-header" style={{ cursor: 'default' }}>
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="year-badge">{arc.year}</span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {arcDoneCount}/{arc.episodes.length} watched
                      </span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: 'var(--text-strong)', marginTop: '0.35rem' }}>
                      {arc.titleRo}
                    </h3>
                    <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      {arc.noteRo}
                    </p>
                  </div>

                  <button
                    type="button"
                    className={`watch-btn ${isAllDone ? 'watched' : ''}`}
                    onClick={() => markArcWatched(arcCodes, !isAllDone)}
                  >
                    <CheckCheck size={15} />
                    {isAllDone ? 'Completed' : 'Mark All'}
                  </button>
                </div>

                <div>
                  {visibleEps.map((ep) => {
                    const isW = Boolean(watchedEpisodes[ep.code]);
                    return (
                      <div key={ep.code} className={`cw-episode-row ${isW ? 'watched' : ''}`}>
                        <div className="cw-order-num">#{ep.order}</div>
                        <div className="cw-code-badge">
                          {ep.code.replace('AND-', '').replace('REB-', '')}
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                            <strong style={{ color: 'var(--text-strong)', fontSize: '0.95rem' }}>{ep.title}</strong>
                            {ep.essentialEp && (
                              <span style={{ fontSize: '0.68rem', color: 'var(--saber-gold-text)', border: '1px solid rgba(251,191,36,0.4)', borderRadius: '4px', padding: '0.05rem 0.38rem' }}>
                                Key Episode
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
                            {ep.noteRo}
                          </div>
                        </div>
                        <div className="cw-episode-actions">
                          <ImdbBadge rating={IMDB_SW_EPISODE_RATINGS[ep.code]} />
                          <button
                            type="button"
                            className={`watch-btn ${isW ? 'watched' : ''}`}
                            onClick={() => toggleWatchedEpisode(ep.code)}
                          >
                            {isW ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                            {isW ? 'Watched' : 'Watch'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
