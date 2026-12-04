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

const TYPE_META = {
  film: { label: 'Film', className: 'type-film', Icon: Film },
  'live-action': { label: 'Serial Live-Action', className: 'type-live-action', Icon: Tv },
  animation: { label: 'Animație', className: 'type-animation', Icon: Sparkles }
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
            {/* Custom Illustrated Poster */}
            <MediaPosterArt mediaId={item.id} title={item.title} compact />

            {/* Media Content */}
            <div style={{ flex: 1, minWidth: '250px' }}>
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
                        ? 'Trilogia Originală (#1)'
                        : `Top Esențial #${item.priorityRank}`}
                    </span>
                  )}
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
                        borderColor: 'rgba(56, 189, 248, 0.5)',
                        color: '#7dd3fc',
                        background: 'rgba(56, 189, 248, 0.12)'
                      }}
                      onClick={onGoToCloneWars}
                    >
                      <ListOrdered size={15} />
                      Ghid Clone Wars ({cwWatchedCount}/{cwTotalCount})
                      <ArrowRight size={14} />
                    </button>
                  )}

                  {item.id === 'andor' && (
                    <button
                      type="button"
                      className="watch-btn"
                      style={{
                        borderColor: 'rgba(249, 115, 22, 0.55)',
                        color: '#fdba74',
                        background: 'rgba(249, 115, 22, 0.14)'
                      }}
                      onClick={() => onGoToRebellion('andor')}
                    >
                      <Layers size={15} />
                      Episoade Andor ({andorWatchedCount}/{andorTotalCount}) & Sincronizare
                      <ArrowRight size={14} />
                    </button>
                  )}

                  {item.id === 'rebels' && (
                    <button
                      type="button"
                      className="watch-btn"
                      style={{
                        borderColor: 'rgba(192, 132, 252, 0.55)',
                        color: '#e9d5ff',
                        background: 'rgba(168, 85, 247, 0.14)'
                      }}
                      onClick={() => onGoToRebellion('rebels')}
                    >
                      <Layers size={15} />
                      Episoade Rebels ({rebelsWatchedCount}/{rebelsTotalCount}) & Sincronizare
                      <ArrowRight size={14} />
                    </button>
                  )}

                  {item.id === 'rogue-one' && (
                    <button
                      type="button"
                      className="watch-btn"
                      style={{
                        borderColor: 'rgba(34, 211, 238, 0.5)',
                        color: '#a5f3fc',
                        background: 'rgba(6, 182, 212, 0.12)'
                      }}
                      onClick={() => onGoToRebellion('interleaved')}
                    >
                      <Layers size={15} />
                      Ordinea 5–0 BBY (Andor + Rebels → Rogue One)
                    </button>
                  )}

                  <button
                    type="button"
                    className={`watch-btn ${isWatched ? 'watched' : ''}`}
                    onClick={() => toggleWatchedMedia(item.id)}
                  >
                    {isWatched ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                    {isWatched ? 'Văzut' : 'Marchează văzut'}
                  </button>
                </div>
              </div>

              <h3 className="media-title">{item.title}</h3>
              <div className="media-meta-line">
                Lansare: <strong>{item.releaseYear}</strong> • {item.episodesOrRuntime} • Creat/Regizat de {item.creator} • Era:{' '}
                <span style={{ color: era?.color, fontWeight: 600 }}>{era?.name}</span>
              </div>

              <p className="media-synopsis">{item.synopsisRo}</p>

              <div
                style={{
                  marginTop: '0.75rem',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '10px',
                  background: 'rgba(8, 13, 26, 0.68)',
                  borderLeft: `3px solid ${era?.color || '#38bdf8'}`,
                  fontSize: '0.83rem',
                  color: '#cbd5e1'
                }}
              >
                <strong style={{ color: '#fff' }}>Locul în cronologie: </strong>
                {item.chronologicalContextRo}
              </div>

              <div className="media-pills-row" onClick={(e) => e.stopPropagation()}>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Users size={13} /> Personaje:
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
                  <span
                    className="mini-entity-pill"
                    onClick={() => onSelectMedia(item)}
                    style={{ color: '#7dd3fc' }}
                  >
                    +{item.characterIds.length - 6} detalii
                  </span>
                )}
              </div>

              <div className="media-pills-row" style={{ marginTop: '0.45rem' }} onClick={(e) => e.stopPropagation()}>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <MapPin size={13} /> Locuri:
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
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Compass size={18} color="var(--holo-cyan)" />
          Erele Oficiale Star Wars Canon (fără Sequels)
        </h2>
        {selectedEra !== 'all' && (
          <button
            type="button"
            className="filter-chip active"
            onClick={() => setSelectedEra('all')}
          >
            Arată toate cele 5 ere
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
                {era.roSubtitle} • <strong>{count} producții</strong>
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
              placeholder="Caută producție, personaj (ex: Cassian, Thrawn, Ahsoka), planetă (ex: Scarif, Narkina 5)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="chip-group">
            {[
              { id: 'all', label: 'Toate tipurile' },
              { id: 'film', label: 'Filme' },
              { id: 'live-action', label: 'Live-Action' },
              { id: 'animation', label: 'Animații' }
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
              style={onlyPriority ? { borderColor: '#f59e0b', background: 'rgba(245, 158, 11, 0.2)' } : undefined}
            >
              <Star size={14} color="#fbbf24" />
              Doar Favoritele Esențiale (OT, Andor, Rogue One, Clone Wars, Rebels, Mando...)
            </button>

            {[
              { id: 'all', label: 'Toate' },
              { id: 'unwatched', label: 'Nevăzute' },
              { id: 'watched', label: 'Văzute' }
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
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Ordonare:</span>
            {[
              { id: 'chronological', label: 'Cronologică (BBY → ABY)' },
              { id: 'priority', label: 'Ordinea Importanței Tale' },
              { id: 'release', label: 'Anul Lansării' }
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
        Se afișează <strong>{filteredMedia.length}</strong> producții media • Click pe orice card sau poster pentru fișa enciclopedică detaliată.
      </div>

      {/* Visual Axis */}
      {filteredMedia.length === 0 ? (
        <div className="controls-panel" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <p style={{ color: 'var(--text-secondary)' }}>Nicio producție nu corespunde filtrelor selectate.</p>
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
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: '#fff' }}>
                      {era.name}
                    </h3>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.78rem', color: era.color }}>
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
                          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', color: '#fb923c', fontWeight: 800 }}>
                            ★ PUNCTUL ZERO AL CRONOLOGIEI GALACTICE — 0 BBY / 0 ABY
                          </div>
                          <div style={{ fontSize: '0.82rem', color: '#fed7aa', marginTop: '0.15rem' }}>
                            Bătălia de la Yavin (Distrugerea primei Stele a Morții): tot ce este înainte se măsoară în BBY (Before the Battle of Yavin), iar tot ce urmează în ABY (After the Battle of Yavin).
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
