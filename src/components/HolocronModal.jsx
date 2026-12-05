import React from 'react';
import {
  X,
  Clock,
  CheckCircle2,
  Circle,
  Users,
  MapPin,
  Film,
  Sparkles,
  Shield,
  Sword,
  ListOrdered,
  Globe,
  Layers
} from 'lucide-react';
import { CANON_ERAS, MEDIA_PRODUCTIONS } from '../data/erasAndMedia';
import { CHARACTER_LINKS } from '../data/charactersAndPlanets';
import MediaPosterArt from './MediaPosterArt';

export default function HolocronModal({
  modalState,
  onClose,
  watchedMedia,
  toggleWatchedMedia,
  charactersMap,
  planetsMap,
  onSelectMedia,
  onSelectCharacter,
  onSelectPlanet,
  onGoToCloneWars,
  onGoToRebellion
}) {
  if (!modalState) return null;

  const { kind, data } = modalState;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          style={{
            position: 'sticky',
            float: 'right',
            top: 0,
            background: 'var(--bg-inset)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-strong)',
            width: 36,
            height: 36,
            borderRadius: '50%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {kind === 'media' && (() => {
          const era = CANON_ERAS.find((e) => e.id === data.eraId);
          const isWatched = Boolean(watchedMedia[data.id]);
          return (
            <div>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '1.2rem' }}>
                <div style={{ width: '165px', flexShrink: 0 }}>
                  <MediaPosterArt mediaId={data.id} title={data.title} />
                </div>

                <div style={{ flex: 1, minWidth: '240px' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.6rem' }}>
                    <span className="year-badge">
                      <Clock size={13} /> {data.chronologyLabel}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: era?.color, fontFamily: 'var(--font-display)' }}>
                      {era?.name}
                    </span>
                  </div>

                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.55rem', color: 'var(--text-strong)' }}>
                    {data.title}
                  </h2>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem', marginBottom: '1rem' }}>
                    Released: <strong>{data.releaseYear}</strong> • {data.episodesOrRuntime} • Created/Directed by {data.creator}
                  </div>

                  <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
                    <button
                      type="button"
                      className={`watch-btn ${isWatched ? 'watched' : ''}`}
                      onClick={() => toggleWatchedMedia(data.id)}
                    >
                      {isWatched ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                      {isWatched ? 'Marked as Watched' : 'Mark as Watched'}
                    </button>

                    {data.hasDedicatedGuide && (
                      <button
                        type="button"
                        className="watch-btn"
                        style={{ borderColor: 'var(--holo-cyan)', color: 'var(--holo-cyan-text)' }}
                        onClick={() => {
                          onClose();
                          onGoToCloneWars();
                        }}
                      >
                        <ListOrdered size={16} /> 134-Entry Chronological Order
                      </button>
                    )}

                    {(data.id === 'andor' || data.id === 'rebels' || data.id === 'rogue-one') && (
                      <button
                        type="button"
                        className="watch-btn"
                        style={{ borderColor: '#fb923c', color: 'var(--rebel-orange-text)' }}
                        onClick={() => {
                          onClose();
                          onGoToRebellion(
                            data.id === 'andor'
                              ? 'andor'
                              : data.id === 'rebels'
                              ? 'rebels'
                              : 'interleaved'
                          );
                        }}
                      >
                        <Layers size={16} /> 5–0 BBY Episode Guide & Sync
                      </button>
                    )}
                  </div>

                  <p style={{ fontSize: '0.95rem', color: 'var(--text-strong)' }}>
                    {data.synopsisRo}
                  </p>
                </div>
              </div>

              <div
                style={{
                  padding: '0.95rem 1.1rem',
                  borderRadius: '12px',
                  background: 'rgba(56, 189, 248, 0.08)',
                  borderLeft: `4px solid ${era?.color || '#38bdf8'}`,
                  marginBottom: '1.25rem'
                }}
              >
                <div style={{ fontSize: '0.78rem', fontFamily: 'var(--font-display)', color: 'var(--holo-cyan-text)', marginBottom: '0.25rem' }}>
                  CHRONOLOGICAL PLACEMENT & UNIVERSE CONNECTIONS
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-body-bright)' }}>{data.chronologicalContextRo}</p>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', color: 'var(--text-strong)', marginBottom: '0.5rem' }}>
                  Defining Canon Events:
                </h4>
                <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {data.keyEventsRo.map((ev) => (
                    <li key={ev}>{ev}</li>
                  ))}
                </ul>
              </div>

              <div style={{ marginBottom: '1.15rem' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', color: 'var(--text-strong)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Users size={16} color="var(--holo-cyan)" /> Major Characters ({data.characterIds.length}):
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {data.characterIds.map((cid) => {
                    const ch = charactersMap[cid];
                    if (!ch) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        className="mini-entity-pill"
                        onClick={() => onSelectCharacter(ch)}
                      >
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: ch.color }} />
                        {ch.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', color: 'var(--text-strong)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={16} color="#f59e0b" /> Planets & Locations ({data.planetIds.length}):
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {data.planetIds.map((pid) => {
                    const pl = planetsMap[pid];
                    if (!pl) return null;
                    return (
                      <button
                        key={pid}
                        type="button"
                        className="mini-entity-pill"
                        onClick={() => onSelectPlanet(pl)}
                      >
                        {pl.name} ({pl.region})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

        {kind === 'character' && (() => {
          const appearances = MEDIA_PRODUCTIONS.filter((m) => m.characterIds.includes(data.id)).sort(
            (a, b) => a.yearNumeric - b.yearNumeric
          );
          const links = CHARACTER_LINKS.filter(
            (l) => l.source === data.id || l.target === data.id
          );

          return (
            <div>
              <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-display)', color: data.color, letterSpacing: '0.1em' }}>
                CANON CHARACTER DOSSIER // {data.lifespan}
              </div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.65rem', color: 'var(--text-strong)', marginTop: '0.2rem' }}>
                {data.name}
              </h2>
              <div style={{ fontSize: '0.95rem', color: data.color, fontWeight: 600, marginBottom: '1rem' }}>
                {data.titleRo}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.65rem', marginBottom: '1.15rem' }}>
                <div className="kpi-card">
                  <div className="kpi-label"><Shield size={12} /> Faction / Affiliation</div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-strong)', marginTop: 4 }}>{data.faction}</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label"><Sparkles size={12} /> Species & Homeworld</div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-strong)', marginTop: 4 }}>{data.species} • {data.homeworld}</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label"><Sword size={12} /> Weapon / Signature</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-strong)', marginTop: 4 }}>{data.weapon}</div>
                </div>
              </div>

              <p style={{ fontSize: '0.95rem', color: 'var(--text-strong)', marginBottom: '0.95rem' }}>{data.bioRo}</p>

              <div
                style={{
                  padding: '0.75rem 1rem',
                  borderLeft: `3px solid ${data.color}`,
                  background: 'var(--bg-inset)',
                  borderRadius: '8px',
                  fontStyle: 'italic',
                  color: 'var(--text-strong)',
                  marginBottom: '1.25rem'
                }}
              >
                {data.keyQuote}
              </div>

              {links.length > 0 && (
                <div style={{ marginBottom: '1.25rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.96rem', color: 'var(--text-strong)', marginBottom: '0.5rem' }}>
                    Key Galactic Relationships:
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {links.map((lk, idx) => {
                      const otherId = lk.source === data.id ? lk.target : lk.source;
                      const other = charactersMap[otherId];
                      if (!other) return null;
                      return (
                        <button
                          key={`${otherId}-${idx}`}
                          type="button"
                          className="mini-entity-pill"
                          onClick={() => onSelectCharacter(other)}
                        >
                          <strong style={{ color: other.color }}>{other.name}</strong>
                          <span style={{ color: 'var(--text-muted)' }}>({lk.labelRo})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.96rem', color: 'var(--text-strong)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Film size={16} color="var(--holo-cyan)" /> Chronological Appearances ({appearances.length}):
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {appearances.map((m) => (
                    <div
                      key={m.id}
                      onClick={() => onSelectMedia(m)}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.6rem 0.85rem',
                        borderRadius: '9px',
                        background: 'var(--bg-inset)',
                        border: '1px solid var(--border-subtle)',
                        cursor: 'pointer'
                      }}
                    >
                      <span style={{ fontWeight: 600, color: 'var(--text-strong)', fontSize: '0.9rem' }}>{m.title}</span>
                      <span className="year-badge">{m.chronologyLabel}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {kind === 'planet' && (() => {
          const appearances = MEDIA_PRODUCTIONS.filter((m) => m.planetIds.includes(data.id)).sort(
            (a, b) => a.yearNumeric - b.yearNumeric
          );

          return (
            <div>
              <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-display)', color: data.color, letterSpacing: '0.1em' }}>
                PLANETARY SYSTEM // {data.region}
              </div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.65rem', color: 'var(--text-strong)', marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Globe size={24} color={data.color} /> {data.name}
              </h2>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Climate & Terrain: {data.climate}
              </div>

              <p style={{ fontSize: '0.95rem', color: 'var(--text-strong)', marginBottom: '1.2rem' }}>
                {data.descriptionRo}
              </p>

              <div style={{ marginBottom: '1.2rem' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.96rem', color: 'var(--text-strong)', marginBottom: '0.5rem' }}>
                  Iconic Landmarks on {data.name}:
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {data.notablePlaces.map((loc) => (
                    <span key={loc} className="mini-entity-pill">
                      <MapPin size={12} color={data.color} /> {loc}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.96rem', color: 'var(--text-strong)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Film size={16} color="var(--holo-cyan)" /> Productions Set on {data.name} ({appearances.length}):
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {appearances.map((m) => (
                    <div
                      key={m.id}
                      onClick={() => onSelectMedia(m)}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.6rem 0.85rem',
                        borderRadius: '9px',
                        background: 'var(--bg-inset)',
                        border: '1px solid var(--border-subtle)',
                        cursor: 'pointer'
                      }}
                    >
                      <span style={{ fontWeight: 600, color: 'var(--text-strong)', fontSize: '0.9rem' }}>{m.title}</span>
                      <span className="year-badge">{m.chronologyLabel}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
