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

export default function CloneWarsGuideView({
  watchedCw,
  toggleWatchedCw,
  markArcWatched
}) {
  const [onlyEssential, setOnlyEssential] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState('arcs'); // 'arcs' | 'flat'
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
          background: 'linear-gradient(135deg, rgba(14, 25, 48, 0.94), rgba(19, 18, 42, 0.9))',
          borderColor: 'rgba(56, 189, 248, 0.4)'
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.74rem', color: 'var(--holo-cyan)', letterSpacing: '0.14em' }}>
              ORDINEA CRONOLOGICĂ OFICIALĂ STARWARS.COM (22 BBY → 19 BBY)
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.45rem', color: '#fff', marginTop: '0.25rem' }}>
              Ghidul Complet Star Wars: The Clone Wars (134 Intrări)
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.45rem' }}>
              Serialul a fost creat ca o antologie și difuzat cu numeroase prequels și continuări intercalate între sezoanele 1–7. De exemplu, cronologia reală începe cu <strong>Sezonul 2 Ep. 16</strong>, urmat de <strong>Sezonul 1 Ep. 16</strong>, apoi <strong>Filmul din 2008</strong>, și abia apoi antrenamentul recruților din <strong>Sezonul 3 Ep. 1</strong>!
            </p>
          </div>

          {/* Progress & Next Episode To Watch */}
          <div
            style={{
              background: 'rgba(6, 10, 22, 0.85)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '14px',
              padding: '1.1rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                Progresul tău în Războiul Clonelor
              </span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: '#7dd3fc', fontWeight: 700 }}>
                {watchedCount} / {totalCount} ({progressPct}%)
              </span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(148,163,184,0.16)', borderRadius: '999px', overflow: 'hidden', marginBottom: '0.9rem' }}>
              <div
                style={{
                  width: `${progressPct}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #38bdf8, #10b981)',
                  transition: 'width 0.3s ease'
                }}
              />
            </div>

            {nextEpisode ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#fbbf24', fontWeight: 700 }}>
                    <Play size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    Următorul la rând (#{nextEpisode.order})
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
                    [{nextEpisode.code}] {nextEpisode.title}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {nextEpisode.arcTitleRo}
                  </div>
                </div>
                <button
                  type="button"
                  className="watch-btn"
                  style={{ borderColor: '#10b981', color: '#6ee7b7', background: 'rgba(16, 185, 129, 0.14)' }}
                  onClick={() => toggleWatchedCw(nextEpisode.code)}
                >
                  <CheckCircle2 size={15} /> Bifează văzut
                </button>
              </div>
            ) : (
              <div style={{ color: '#6ee7b7', fontSize: '0.9rem', fontWeight: 600 }}>
                Felicitări! Ai parcurs toate episoadele din selecție! Forța este cu tine.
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
              placeholder="Caută după cod (ex: S3E01, S5E16, S7E10), titlu sau subiect (ex: Umbara, Fives, Maul, Mortis, Saw)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="chip-group">
            <button
              type="button"
              className={`filter-chip ${onlyEssential ? 'active' : ''}`}
              onClick={() => setOnlyEssential(!onlyEssential)}
              style={onlyEssential ? { borderColor: '#f59e0b', background: 'rgba(245, 158, 11, 0.2)' } : undefined}
            >
              <Star size={14} color="#fbbf24" />
              Doar Episoadele Esențiale (fără filler)
            </button>

            {[
              { id: 'arcs', label: 'Grupat pe 14 Arcuri Narative' },
              { id: 'flat', label: 'Listă Continuă (#1 → #134)' }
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
              { id: 'all', label: 'Toate episoadele' },
              { id: 'unwatched', label: 'Doar Nevăzute' },
              { id: 'watched', label: 'Doar Văzute' }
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
                          <Star size={11} /> Arc Esențial Canon
                        </span>
                      )}
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {arcWatchedCount}/{arc.episodes.length} văzute
                      </span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: '#fff', marginTop: '0.4rem' }}>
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
                          background: 'rgba(168, 85, 247, 0.16)',
                          border: '1px solid rgba(168, 85, 247, 0.4)',
                          color: '#e9d5ff',
                          fontSize: '0.76rem'
                        }}
                      >
                        <Sparkles size={12} /> {arc.bonusTieIn}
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
                      {allArcWatched ? 'Arc completat' : 'Bifează tot arcul'}
                    </button>
                    <button
                      type="button"
                      className="watch-btn"
                      onClick={() => toggleArcCollapse(arc.id)}
                      aria-label="Restrânge sau extinde"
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
                              <strong style={{ color: '#f8fafc', fontSize: '0.95rem' }}>{ep.title}</strong>
                              {(ep.essentialEp || ep.isFilm) && (
                                <span style={{ fontSize: '0.68rem', color: '#fbbf24', border: '1px solid rgba(251,191,36,0.4)', borderRadius: '4px', padding: '0.05rem 0.38rem' }}>
                                  Cheie
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
                              {ep.noteRo}
                            </div>
                          </div>
                          <div className="cw-episode-actions">
                            <button
                              type="button"
                              className={`watch-btn ${isWatched ? 'watched' : ''}`}
                              onClick={() => toggleWatchedCw(ep.code)}
                            >
                              {isWatched ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                              {isWatched ? 'Văzut' : 'Văzut?'}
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
                    <strong style={{ color: '#f8fafc', fontSize: '0.95rem' }}>{ep.title}</strong>
                    <span style={{ fontSize: '0.73rem', color: '#7dd3fc' }}>({ep.arcTitleRo})</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{ep.noteRo}</div>
                </div>
                <div className="cw-episode-actions">
                  <button
                    type="button"
                    className={`watch-btn ${isWatched ? 'watched' : ''}`}
                    onClick={() => toggleWatchedCw(ep.code)}
                  >
                    {isWatched ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                    {isWatched ? 'Văzut' : 'Văzut?'}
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
