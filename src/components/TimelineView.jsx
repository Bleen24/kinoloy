import React, { useMemo, useState } from 'react';
import {
  Film,
  Tv,
  Sparkles,
  CheckCircle2,
  Circle,
  Search,
  Star,
  ListOrdered,
  Clock,
  Compass,
  MapPin,
  Users,
  ArrowRight,
  Layers
} from 'lucide-react';
import { CANON_ERAS, MEDIA_PRODUCTIONS } from '../data/erasAndMedia';
import MediaPosterArt from './MediaPosterArt';
import ImdbBadge from './ImdbBadge';
import { IMDB_SW_TITLE_RATINGS } from '../data/imdbStarWarsRatings';

const TYPE_META = {
  film: { label: 'Film', className: 'type-film', Icon: Film },
  'live-action': { label: 'Live-Action Series', className: 'type-live-action', Icon: Tv },
  animation: { label: 'Animation', className: 'type-animation', Icon: Sparkles }
};

export default function TimelineView({
  watchedMedia,
  toggleWatchedMedia,
  cwWatchedCount,
  cwTotalCount,
  andorWatchedCount,
  andorTotalCount,
  rebelsWatchedCount,
  rebelsTotalCount,
  onSelectMedia,
  onSelectCharacter,
  onSelectPlanet,
  onGoToCloneWars,
  onGoToRebellion,
  charactersMap,
  planetsMap
}) {
  const [selectedEra, setSelectedEra] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [onlyPriority, setOnlyPriority] = useState(false);
  const [watchFilter, setWatchFilter] = useState('all');
  const [sortMode, setSortMode] = useState('chronological');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMedia = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MEDIA_PRODUCTIONS.filter((item) => {
      if (selectedEra !== 'all' && item.eraId !== selectedEra) return false;
      if (selectedType !== 'all' && item.type !== selectedType) return false;
      if (onlyPriority && !item.isEssential) return false;

      const isWatched = Boolean(watchedMedia[item.id]);
      if (watchFilter === 'watched' && !isWatched) return false;
      if (watchFilter === 'unwatched' && isWatched) return false;

      if (q) {
        const charNames = item.characterIds
          .map((cid) => charactersMap[cid]?.name || '')
          .join(' ')
          .toLowerCase();
        const planetNames = item.planetIds
          .map((pid) => planetsMap[pid]?.name || '')
          .join(' ')
          .toLowerCase();
        const haystack = `${item.title} ${item.chronologyLabel} ${item.synopsisRo} ${item.chronologicalContextRo} ${charNames} ${planetNames}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortMode === 'priority') {
      return [...list].sort((a, b) => a.priorityRank - b.priorityRank || a.yearNumeric - b.yearNumeric);
    }
    if (sortMode === 'release') {
      return [...list].sort((a, b) => a.releaseYear - b.releaseYear);
    }
    return [...list].sort((a, b) => a.yearNumeric - b.yearNumeric);
  }, [selectedEra, selectedType, onlyPriority, watchFilter, sortMode, searchQuery, watchedMedia, charactersMap, planetsMap]);

  const erasMap = useMemo(() => {
    const map = {};
    CANON_ERAS.forEach((e) => {
      map[e.id] = e;
    });
    return map;
  }, []);

  const renderMediaCard = (item) => {
    const typeInfo = TYPE_META[item.type] || TYPE_META.film;
    const TypeIcon = typeInfo.Icon;
    const era = erasMap[item.eraId];
    const isWatched = Boolean(watchedMedia[item.id]);

    return (
      <div key={item.id} className="timeline-item">
        <div
          className={`timeline-node ${isWatched ? 'watched' : ''}`}
          style={{ '--node-color': era?.color || '#38bdf8' }}
        />
        <div
          className={`media-card ${item.priorityRank <= 3 ? 'priority-focus' : ''}`}
          onClick={() => onSelectMedia(item)}
        >
          <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <MediaPosterArt mediaId={item.id} title={item.title} compact />

            <div style={{ flex: 1, minWidth: 'min(250px, 100%)' }}>
              <div className="media-card-top">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                  <span className="year-badge">
                    <Clock size={13} />
                    {item.chronologyLabel}
                  </span>
                  <span className={`type-badge ${typeInfo.className}`}>
                    <TypeIcon size={13} />
                    {typeInfo.label}
                  </span>
                  {item.isEssential && (
                    <span className="essential-badge">
                      <Star size={12} />
                      {item.priorityRank === 1
                        ? 'Original Trilogy (#1)'
                        : `Essential Rank #${item.priorityRank}`}
                    </span>
                  )}
                  <ImdbBadge
                    rating={IMDB_SW_TITLE_RATINGS[item.id]}
                    label={item.type === 'film' ? 'Nota IMDb a filmului' : 'Nota IMDb a serialului'}
                  />
                </div>

                <div
                  style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {item.hasDedicatedGuide && (
                    <button
                      type="button"
                      className="watch-btn"
                      style={{
                        borderColor: 'color-mix(in srgb, var(--holo-cyan) 50%, transparent)',
                        color: 'var(--holo-cyan-text)',
                        background: 'color-mix(in srgb, var(--holo-cyan) 12%, var(--bg-elevated))'
                      }}
                      onClick={onGoToCloneWars}
                    >
                      <ListOrdered size={15} />
                      Clone Wars Order ({cwWatchedCount}/{cwTotalCount})
                      <ArrowRight size={14} />
                    </button>
                  )}

                  {item.id === 'andor' && (
                    <button
                      type="button"
                      className="watch-btn"
                      style={{
                        borderColor: 'color-mix(in srgb, var(--rebel-orange) 50%, transparent)',
                        color: 'var(--rebel-orange-text)',
                        background: 'color-mix(in srgb, var(--rebel-orange) 12%, var(--bg-elevated))'
                      }}
                      onClick={() => onGoToRebellion('andor')}
                    >
                      <Layers size={15} />
                      Andor Guide ({andorWatchedCount}/{andorTotalCount}) & Sync
                      <ArrowRight size={14} />
                    </button>
                  )}

                  {item.id === 'rebels' && (
                    <button
                      type="button"
                      className="watch-btn"
                      style={{
                        borderColor: 'color-mix(in srgb, var(--purple-mace) 50%, transparent)',
                        color: 'var(--purple-mace)',
                        background: 'color-mix(in srgb, var(--purple-mace) 10%, var(--bg-elevated))'
                      }}
                      onClick={() => onGoToRebellion('rebels')}
                    >
                      <Layers size={15} />
                      Rebels Guide ({rebelsWatchedCount}/{rebelsTotalCount}) & Sync
                      <ArrowRight size={14} />
                    </button>
                  )}

                  {item.id === 'rogue-one' && (
                    <button
                      type="button"
                      className="watch-btn"
                      style={{
                        borderColor: 'color-mix(in srgb, var(--holo-cyan) 50%, transparent)',
                        color: 'var(--holo-cyan-text)'
                      }}
                      onClick={() => onGoToRebellion('interleaved')}
                    >
                      <Layers size={15} />
                      5–0 BBY Sync (Andor + Rebels → Rogue One)
                    </button>
                  )}

                  <button
                    type="button"
                    className={`watch-btn ${isWatched ? 'watched' : ''}`}
                    onClick={() => toggleWatchedMedia(item.id)}
                  >
                    {isWatched ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                    {isWatched ? 'Watched' : 'Mark Watched'}
                  </button>
                </div>
              </div>

              <h3 className="media-title">{item.title}</h3>
              <div className="media-meta-line">
                Released: <strong>{item.releaseYear}</strong> • {item.episodesOrRuntime} • Created/Directed by {item.creator} • Era:{' '}
                <span style={{ color: era?.color, fontWeight: 600 }}>{era?.name}</span>
              </div>

              <p className="media-synopsis">{item.synopsisRo}</p>

              <div
                className="context-callout"
                style={{ borderLeft: `3px solid ${era?.color || 'var(--holo-cyan)'}` }}
              >
                <strong style={{ color: 'var(--text-strong)' }}>Chronological Context: </strong>
                {item.chronologicalContextRo}
              </div>

              <div className="media-pills-row" onClick={(e) => e.stopPropagation()}>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Users size={13} /> Characters:
                </span>
                {item.characterIds.slice(0, 6).map((cid) => {
                  const ch = charactersMap[cid];
                  if (!ch) return null;
                  return (
                    <button
                      key={cid}
                      type="button"
                      className="mini-entity-pill"
                      onClick={() => onSelectCharacter(ch)}
                    >
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          background: ch.color
                        }}
                      />
                      {ch.name}
                    </button>
                  );
                })}
                {item.characterIds.length > 6 && (
                  <button
                    type="button"
                    className="mini-entity-pill"
                    onClick={() => onSelectMedia(item)}
                    style={{ color: 'var(--holo-cyan-text)' }}
                  >
                    +{item.characterIds.length - 6} more
                  </button>
                )}
              </div>

              <div className="media-pills-row" style={{ marginTop: '0.45rem' }} onClick={(e) => e.stopPropagation()}>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <MapPin size={13} /> Locations:
                </span>
                {item.planetIds.map((pid) => {
                  const pl = planetsMap[pid];
                  if (!pl) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      className="mini-entity-pill"
                      onClick={() => onSelectPlanet(pl)}
                    >
                      {pl.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {/* Era Ribbon */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', color: 'var(--text-strong)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Compass size={18} color="var(--holo-cyan)" />
          Official Star Wars Canon Eras (Through New Republic)
        </h2>
        {selectedEra !== 'all' && (
          <button
            type="button"
            className="filter-chip active"
            onClick={() => setSelectedEra('all')}
          >
            Show All 5 Eras
          </button>
        )}
      </div>

      <div className="era-ribbon">
        {CANON_ERAS.map((era) => {
          const count = MEDIA_PRODUCTIONS.filter((m) => m.eraId === era.id).length;
          return (
            <button
              key={era.id}
              type="button"
              className={`era-card-btn ${selectedEra === era.id ? 'active' : ''}`}
              style={{ '--era-color': era.color }}
              onClick={() => setSelectedEra(selectedEra === era.id ? 'all' : era.id)}
            >
              <div className="era-years">{era.years}</div>
              <div className="era-name">{era.name}</div>
              <div className="era-ro-sub">
                {era.roSubtitle} • <strong>{count} entries</strong>
              </div>
            </button>
          );
        })}
      </div>

      {/* Filter & Search Bar */}
      <div className="controls-panel">
        <div className="controls-row">
          <div className="search-box">
            <Search size={17} />
            <input
              type="text"
              className="search-input"
              placeholder="Search production, character (e.g. Cassian, Thrawn, Ahsoka), or planet (e.g. Scarif, Narkina 5)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="chip-group">
            {[
              { id: 'all', label: 'All Formats' },
              { id: 'film', label: 'Films' },
              { id: 'live-action', label: 'Live-Action' },
              { id: 'animation', label: 'Animation' }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                className={`filter-chip ${selectedType === t.id ? 'active' : ''}`}
                onClick={() => setSelectedType(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="controls-row">
          <div className="chip-group">
            <button
              type="button"
              className={`filter-chip ${onlyPriority ? 'active' : ''}`}
              onClick={() => setOnlyPriority(!onlyPriority)}
              style={onlyPriority ? { borderColor: 'var(--saber-gold)' } : undefined}
            >
              <Star size={14} color="var(--saber-gold)" />
              Core Essentials Only (OT, Andor, Rogue One, Clone Wars, Rebels, Mando...)
            </button>

            {[
              { id: 'all', label: 'All' },
              { id: 'unwatched', label: 'Unwatched' },
              { id: 'watched', label: 'Watched' }
            ].map((w) => (
              <button
                key={w.id}
                type="button"
                className={`filter-chip ${watchFilter === w.id ? 'active' : ''}`}
                onClick={() => setWatchFilter(w.id)}
              >
                {w.label}
              </button>
            ))}
          </div>

          <div className="chip-group">
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Sort by:</span>
            {[
              { id: 'chronological', label: 'Chronological (BBY → ABY)' },
              { id: 'priority', label: 'Essential Priority' },
              { id: 'release', label: 'Release Year' }
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                className={`filter-chip ${sortMode === s.id ? 'active' : ''}`}
                onClick={() => setSortMode(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div style={{ marginBottom: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        Showing <strong>{filteredMedia.length}</strong> Canon productions • Click any card or poster for full dossier.
      </div>

      {/* Visual Axis */}
      {filteredMedia.length === 0 ? (
        <div className="controls-panel" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <p style={{ color: 'var(--text-secondary)' }}>No productions match the active filters.</p>
        </div>
      ) : sortMode === 'chronological' ? (
        <div className="timeline-wrapper">
          {CANON_ERAS.map((era) => {
            const itemsInEra = filteredMedia.filter((m) => m.eraId === era.id);
            if (itemsInEra.length === 0) return null;

            return (
              <React.Fragment key={era.id}>
                <div className="timeline-era-header" style={{ '--era-color': era.color }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: 'var(--text-strong)' }}>
                      {era.name}
                    </h3>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.78rem', fontWeight: 700, color: era.color }}>
                      {era.years}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    {era.descriptionRo}
                  </p>
                </div>

                {itemsInEra.map((item) => (
                  <React.Fragment key={item.id}>
                    {item.id === 'a-new-hope' && (
                      <div className="yavin-divider">
                        <div>
                          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', color: 'var(--rebel-orange-text)', fontWeight: 800 }}>
                            ★ GALACTIC CALENDAR ZERO POINT — 0 BBY / 0 ABY
                          </div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--text-body-bright)', marginTop: '0.15rem' }}>
                            Battle of Yavin (Destruction of the first Death Star): all prior events are dated BBY (Before the Battle of Yavin) and all subsequent events ABY (After the Battle of Yavin).
                          </div>
                        </div>
                      </div>
                    )}
                    {renderMediaCard(item)}
                  </React.Fragment>
                ))}
              </React.Fragment>
            );
          })}
        </div>
      ) : (
        <div className="timeline-wrapper">
          {filteredMedia.map((item) => renderMediaCard(item))}
        </div>
      )}
    </div>
  );
}
