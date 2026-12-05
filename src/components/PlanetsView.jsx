import React, { useMemo, useState } from 'react';
import { Globe, MapPin, Search, Film, Compass } from 'lucide-react';
import { PLANETS } from '../data/charactersAndPlanets';
import { MEDIA_PRODUCTIONS } from '../data/erasAndMedia';

const REGIONS = ['all', 'Core Worlds', 'Inner Rim', 'Mid Rim', 'Outer Rim', 'Extragalactic'];

export default function PlanetsView({ onSelectPlanet, onSelectMedia }) {
  const [regionFilter, setRegionFilter] = useState('all');
  const [mediaFilter, setMediaFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [hoveredPlanet, setHoveredPlanet] = useState(PLANETS[0]);

  const planetAppearances = useMemo(() => {
    const map = {};
    PLANETS.forEach((p) => {
      map[p.id] = MEDIA_PRODUCTIONS.filter((m) => m.planetIds.includes(p.id));
    });
    return map;
  }, []);

  const filteredPlanets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PLANETS.filter((p) => {
      if (regionFilter !== 'all' && !p.region.toLowerCase().includes(regionFilter.toLowerCase())) {
        return false;
      }
      if (mediaFilter !== 'all') {
        const m = MEDIA_PRODUCTIONS.find((item) => item.id === mediaFilter);
        if (!m || !m.planetIds.includes(p.id)) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.region} ${p.climate} ${p.descriptionRo} ${p.notablePlaces.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [regionFilter, mediaFilter, search]);

  return (
    <div>
      {/* Interactive Galactic Map */}
      <div className="graph-stage" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--holo-cyan)', letterSpacing: '0.14em' }}>
              ASTROGATION HOLOCRON // INTERACTIVE GALACTIC MAP
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: 'var(--text-strong)' }}>
              Key Worlds of Star Wars Canon (From Coruscant to Peridea)
            </h2>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Hover over a star system or click to open its full planetary dossier
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(260px, 1fr)', gap: '1.25rem', alignItems: 'center' }}>
          <div style={{ width: '100%', overflowX: 'auto' }}>
            <svg
              viewBox="0 0 800 440"
              style={{
                width: '100%',
                height: 'auto',
                minWidth: '520px',
                background: 'radial-gradient(ellipse at 46% 46%, rgba(56, 189, 248, 0.14) 0%, rgba(15, 23, 42, 0.55) 45%, rgba(4, 7, 15, 0.95) 100%)',
                borderRadius: '12px',
                border: '1px solid rgba(56, 189, 248, 0.2)'
              }}
            >
              {/* Concentric Galactic Rings */}
              <ellipse cx="370" cy="210" rx="68" ry="48" fill="none" stroke="rgba(56, 189, 248, 0.25)" strokeDasharray="4 4" />
              <ellipse cx="370" cy="210" rx="145" ry="102" fill="none" stroke="rgba(56, 189, 248, 0.18)" strokeDasharray="4 4" />
              <ellipse cx="370" cy="210" rx="235" ry="155" fill="none" stroke="rgba(56, 189, 248, 0.14)" strokeDasharray="4 4" />
              <ellipse cx="370" cy="210" rx="325" ry="198" fill="none" stroke="rgba(245, 158, 11, 0.18)" strokeDasharray="6 4" />

              {/* Galactic Core Glow */}
              <circle cx="345" cy="205" r="18" fill="rgba(253, 224, 71, 0.22)" />
              <text x="315" y="168" fill="rgba(148,163,184,0.55)" fontSize="10" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
                CORE WORLDS
              </text>
              <text x="435" y="130" fill="rgba(148,163,184,0.45)" fontSize="10" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
                MID RIM
              </text>
              <text x="565" y="88" fill="rgba(245,158,11,0.55)" fontSize="10" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
                OUTER RIM
              </text>
              <text x="655" y="34" fill="rgba(192,132,252,0.75)" fontSize="10" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
                EXTRAGALACTIC
              </text>

              {/* Hyperspace Lanes */}
              <path
                d="M 368 194 L 464 286 L 592 299"
                fill="none"
                stroke="rgba(56, 189, 248, 0.16)"
                strokeWidth="1.2"
              />
              <path
                d="M 368 194 L 512 101 L 656 105 L 744 66"
                fill="none"
                stroke="rgba(192, 132, 252, 0.22)"
                strokeDasharray="3 3"
                strokeWidth="1.2"
              />

              {/* Planet Nodes */}
              {filteredPlanets.map((planet) => {
                const cx = (planet.coords.x / 100) * 800;
                const cy = (planet.coords.y / 100) * 440;
                const isActive = hoveredPlanet?.id === planet.id;
                return (
                  <g
                    key={planet.id}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredPlanet(planet)}
                    onClick={() => onSelectPlanet(planet)}
                  >
                    {isActive && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={14}
                        fill="none"
                        stroke={planet.color}
                        strokeWidth="1.6"
                        opacity="0.85"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isActive ? 6.5 : 5}
                      fill={planet.color}
                      stroke="#05070d"
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx + 9}
                      y={cy + 4}
                      fill={isActive ? '#ffffff' : '#cbd5e1'}
                      fontSize={isActive ? '12' : '10.5'}
                      fontWeight={isActive ? '700' : '500'}
                      fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                    >
                      {planet.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected / Hovered Planet HUD Readout */}
          {hoveredPlanet && (
            <div
              style={{
                background: 'var(--bg-inset)',
                border: `1px solid ${hoveredPlanet.color}`,
                borderRadius: '14px',
                padding: '1.15rem'
              }}
            >
              <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-display)', color: hoveredPlanet.color, textTransform: 'uppercase' }}>
                {hoveredPlanet.region}
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', color: 'var(--text-strong)', marginTop: '0.2rem' }}>
                {hoveredPlanet.name}
              </h3>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
                Climate: {hoveredPlanet.climate}
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>
                {hoveredPlanet.descriptionRo}
              </p>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-strong)', marginBottom: '0.4rem', fontWeight: 600 }}>
                Iconic Locations:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.9rem' }}>
                {hoveredPlanet.notablePlaces.map((loc) => (
                  <span key={loc} className="mini-entity-pill">
                    <MapPin size={11} /> {loc}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="watch-btn"
                style={{ width: '100%', justifyContent: 'center', borderColor: hoveredPlanet.color, color: 'var(--text-strong)' }}
                onClick={() => onSelectPlanet(hoveredPlanet)}
              >
                <Compass size={15} /> Open Full Planetary File
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="controls-panel">
        <div className="controls-row">
          <div className="search-box">
            <Search size={17} />
            <input
              type="text"
              className="search-input"
              placeholder="Search planet or landmark (e.g. Mos Eisley, Rix Road, Citadel, Sundari, World Between Worlds)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={mediaFilter}
            onChange={(e) => setMediaFilter(e.target.value)}
            style={{
              padding: '0.6rem 0.9rem',
              borderRadius: '10px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-inset)',
              color: 'var(--text-primary)',
              fontSize: '0.86rem',
              minWidth: '240px'
            }}
          >
            <option value="all">All Canon Productions</option>
            {MEDIA_PRODUCTIONS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title}
              </option>
            ))}
          </select>
        </div>

        <div className="chip-group">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              className={`filter-chip ${regionFilter === r ? 'active' : ''}`}
              onClick={() => setRegionFilter(r)}
            >
              {r === 'all' ? 'All Galactic Regions' : r}
            </button>
          ))}
        </div>
      </div>

      {/* Planet Cards Grid */}
      <div className="cards-grid">
        {filteredPlanets.map((planet) => {
          const apps = planetAppearances[planet.id] || [];
          return (
            <div
              key={planet.id}
              className="entity-card"
              style={{ '--accent': planet.color }}
              onClick={() => onSelectPlanet(planet)}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-display)', color: planet.color }}>
                      {planet.region}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.18rem', color: 'var(--text-strong)', marginTop: '0.15rem' }}>
                      {planet.name}
                    </h3>
                  </div>
                  <Globe size={22} color={planet.color} />
                </div>

                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.35rem 0 0.65rem' }}>
                  {planet.climate}
                </div>

                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {planet.descriptionRo}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.75rem' }}>
                  {planet.notablePlaces.map((place) => (
                    <span key={place} className="mini-entity-pill">
                      <MapPin size={11} /> {place}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '0.95rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }} onClick={(e) => e.stopPropagation()}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Film size={12} /> Featured in {apps.length} productions:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {apps.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className="mini-entity-pill"
                      onClick={() => onSelectMedia(m)}
                    >
                      {m.title.replace('Star Wars: ', '').replace(/\(.*\)/, '').trim()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
