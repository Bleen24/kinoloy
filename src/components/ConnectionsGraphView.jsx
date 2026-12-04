import React, { useMemo, useState } from 'react';
import { Network, Sparkles, ArrowRight } from 'lucide-react';
import { CHARACTERS, CHARACTER_LINKS } from '../data/charactersAndPlanets';
import { MEDIA_PRODUCTIONS } from '../data/erasAndMedia';

// Poziții atent aranjate pe grupuri narative (Jedi Lineage, Skywalker Family, Sith/Empire, Rebellion/Andor, Ghost/Mandalore)
const NODE_POSITIONS = {
  // Linia Jedi (stânga-sus -> centru)
  yoda: { x: 140, y: 80 },
  dooku: { x: 255, y: 75 },
  'qui-gon-jinn': { x: 225, y: 165 },
  'mace-windu': { x: 95, y: 170 },
  'obi-wan-kenobi': { x: 345, y: 185 },

  // Nucleul Skywalker / Clone Wars (centru)
  'anakin-skywalker': { x: 465, y: 210 },
  'padme-amidala': { x: 475, y: 315 },
  'darth-vader': { x: 600, y: 175 },
  palpatine: { x: 485, y: 78 },
  maul: { x: 375, y: 95 },
  'captain-rex': { x: 355, y: 290 },
  'ahsoka-tano': { x: 485, y: 405 },

  // Trilogia Originală (centru-dreapta)
  'luke-skywalker': { x: 635, y: 310 },
  'leia-organa': { x: 605, y: 395 },
  'bail-organa': { x: 495, y: 485 },
  'han-solo': { x: 745, y: 385 },
  chewbacca: { x: 865, y: 365 },
  'lando-calrissian': { x: 855, y: 445 },
  'r2-d2': { x: 730, y: 270 },
  'c-3po': { x: 835, y: 275 },

  // Andor & Rogue One & Imperiu (stânga-jos)
  'mon-mothma': { x: 340, y: 495 },
  'luthen-rael': { x: 205, y: 465 },
  'dedra-meero': { x: 95, y: 420 },
  'cassian-andor': { x: 195, y: 555 },
  'kino-loy': { x: 85, y: 545 },
  'jyn-erso': { x: 305, y: 580 },
  'k-2so': { x: 185, y: 630 },
  'saw-gerrera': { x: 95, y: 625 },
  tarkin: { x: 725, y: 135 },

  // Rebels, Ahsoka & Mandalorieni (dreapta-jos & dreapta-sus)
  thrawn: { x: 855, y: 155 },
  'kanan-jarrus': { x: 430, y: 595 },
  'hera-syndulla': { x: 525, y: 590 },
  'ezra-bridger': { x: 565, y: 650 },
  'sabine-wren': { x: 635, y: 550 },
  'bo-katan-kryze': { x: 725, y: 530 },
  'din-djarin': { x: 765, y: 615 },
  grogu: { x: 705, y: 460 },
  'moff-gideon': { x: 885, y: 560 },
  'boba-fett': { x: 875, y: 635 },
  'cad-bane': { x: 935, y: 505 }
};

const LINK_STYLES = {
  'master-apprentice': { color: '#38bdf8', label: 'Maestru → Ucenic (Jedi / Sith)', dash: '' },
  family: { color: '#f472b6', label: 'Familie, Sânge & Destin', dash: '' },
  alliance: { color: '#10b981', label: 'Alianță, Rebeliune & Frăție', dash: '' },
  rivalry: { color: '#ef4444', label: 'Rivalitate & Nemesis', dash: '6 4' }
};

export default function ConnectionsGraphView({ onSelectCharacter }) {
  const [relType, setRelType] = useState('all');
  const [mediaFilter, setMediaFilter] = useState('all');
  const [selectedCharId, setSelectedCharId] = useState('ahsoka-tano');

  const charsById = useMemo(() => {
    const m = {};
    CHARACTERS.forEach((c) => {
      m[c.id] = c;
    });
    return m;
  }, []);

  const activeCharIds = useMemo(() => {
    if (mediaFilter === 'all') return new Set(CHARACTERS.map((c) => c.id));
    const media = MEDIA_PRODUCTIONS.find((m) => m.id === mediaFilter);
    return new Set(media ? media.characterIds : []);
  }, [mediaFilter]);

  const visibleLinks = useMemo(() => {
    return CHARACTER_LINKS.filter((lk) => {
      if (relType !== 'all' && lk.type !== relType) return false;
      if (!activeCharIds.has(lk.source) || !activeCharIds.has(lk.target)) return false;
      return true;
    });
  }, [relType, activeCharIds]);

  const connectedToSelected = useMemo(() => {
    if (!selectedCharId) return new Set();
    const s = new Set([selectedCharId]);
    visibleLinks.forEach((lk) => {
      if (lk.source === selectedCharId) s.add(lk.target);
      if (lk.target === selectedCharId) s.add(lk.source);
    });
    return s;
  }, [selectedCharId, visibleLinks]);

  const selectedCharacter = charsById[selectedCharId] || CHARACTERS[0];

  const selectedCharRelations = useMemo(() => {
    return CHARACTER_LINKS.filter(
      (lk) => lk.source === selectedCharacter.id || lk.target === selectedCharacter.id
    ).map((lk) => {
      const otherId = lk.source === selectedCharacter.id ? lk.target : lk.source;
      return {
        ...lk,
        other: charsById[otherId],
        direction: lk.source === selectedCharacter.id ? 'outgoing' : 'incoming'
      };
    });
  }, [selectedCharacter, charsById]);

  return (
    <div>
      {/* Controls */}
      <div className="controls-panel">
        <div className="controls-row">
          <div className="chip-group">
            <button
              type="button"
              className={`filter-chip ${relType === 'all' ? 'active' : ''}`}
              onClick={() => setRelType('all')}
            >
              <Network size={14} /> Toate Relațiile ({CHARACTER_LINKS.length})
            </button>
            {Object.entries(LINK_STYLES).map(([key, meta]) => (
              <button
                key={key}
                type="button"
                className={`filter-chip ${relType === key ? 'active' : ''}`}
                onClick={() => setRelType(key)}
                style={relType === key ? { borderColor: meta.color } : undefined}
              >
                <span style={{ width: 9, height: 9, borderRadius: '50%', background: meta.color }} />
                {meta.label}
              </button>
            ))}
          </div>

          <select
            value={mediaFilter}
            onChange={(e) => setMediaFilter(e.target.value)}
            style={{
              padding: '0.55rem 0.9rem',
              borderRadius: '10px',
              border: '1px solid var(--border-subtle)',
              background: 'rgba(6, 10, 20, 0.9)',
              color: 'var(--text-primary)',
              fontSize: '0.84rem'
            }}
          >
            <option value="all">Toate producțiile (întreaga rețea)</option>
            {MEDIA_PRODUCTIONS.map((m) => (
              <option key={m.id} value={m.id}>
                Doar personajele din: {m.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Graph + Inspector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(290px, 0.9fr)', gap: '1.25rem', alignItems: 'start' }}>
        <div className="graph-stage" style={{ padding: '0.75rem', overflowX: 'auto' }}>
          <svg viewBox="0 0 990 700" style={{ width: '100%', minWidth: '680px', height: 'auto' }}>
            <defs>
              <marker id="arrow-cyan" markerWidth="8" markerHeight="8" refX="18" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#38bdf8" opacity="0.8" />
              </marker>
            </defs>

            {/* Region Watermarks */}
            <text x="85" y="42" fill="rgba(56,189,248,0.28)" fontSize="11" fontFamily="Orbitron">
              LINIA MAESTRU–PADAWAN JEDI & SITH
            </text>
            <text x="640" y="235" fill="rgba(245,158,11,0.28)" fontSize="11" fontFamily="Orbitron">
              EROII TRILOGIEI ORIGINALE
            </text>
            <text x="70" y="385" fill="rgba(249,115,22,0.32)" fontSize="11" fontFamily="Orbitron">
              REȚEAUA ANDOR & ROGUE ONE
            </text>
            <text x="580" y="685" fill="rgba(16,185,129,0.32)" fontSize="11" fontFamily="Orbitron">
              REBELS • MANDALORE • AHSOKA
            </text>

            {/* Edges */}
            {visibleLinks.map((lk, idx) => {
              const p1 = NODE_POSITIONS[lk.source];
              const p2 = NODE_POSITIONS[lk.target];
              if (!p1 || !p2) return null;
              const styleMeta = LINK_STYLES[lk.type] || LINK_STYLES.alliance;
              const isHighlighted =
                selectedCharId && (lk.source === selectedCharId || lk.target === selectedCharId);

              return (
                <g key={`${lk.source}-${lk.target}-${idx}`}>
                  <line
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={styleMeta.color}
                    strokeWidth={isHighlighted ? 2.8 : 1.35}
                    strokeDasharray={styleMeta.dash}
                    opacity={selectedCharId ? (isHighlighted ? 0.98 : 0.18) : 0.55}
                    markerEnd={lk.type === 'master-apprentice' ? 'url(#arrow-cyan)' : undefined}
                  />
                </g>
              );
            })}

            {/* Character Nodes */}
            {CHARACTERS.filter((c) => activeCharIds.has(c.id)).map((c) => {
              const pos = NODE_POSITIONS[c.id];
              if (!pos) return null;
              const isSelected = selectedCharId === c.id;
              const isNeighbor = connectedToSelected.has(c.id);
              const dimmed = selectedCharId && !isNeighbor;

              return (
                <g
                  key={c.id}
                  style={{ cursor: 'pointer', transition: 'opacity 0.2s ease' }}
                  opacity={dimmed ? 0.28 : 1}
                  onClick={() => setSelectedCharId(c.id)}
                >
                  {isSelected && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={20}
                      fill="none"
                      stroke={c.color}
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                  )}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isSelected ? 13 : 10}
                    fill="#090f1f"
                    stroke={c.color}
                    strokeWidth={isSelected ? 3 : 2}
                  />
                  <circle cx={pos.x} cy={pos.y} r={4} fill={c.color} />
                  <text
                    x={pos.x}
                    y={pos.y + 24}
                    textAnchor="middle"
                    fill={isSelected ? '#ffffff' : '#e2e8f0'}
                    fontSize={isSelected ? '11.5' : '10.2'}
                    fontWeight={isSelected ? '700' : '600'}
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    {c.name.replace(/\(.*\)/, '').trim()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Details & Direct Connections */}
        <div className="controls-panel" style={{ margin: 0 }}>
          <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-display)', color: selectedCharacter.color }}>
            NOD SELECTAT ÎN REȚEA
          </div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', color: '#fff' }}>
            {selectedCharacter.name}
          </h3>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '-0.4rem' }}>
            {selectedCharacter.titleRo}
          </div>

          <button
            type="button"
            className="watch-btn"
            style={{ justifyContent: 'center', borderColor: selectedCharacter.color, color: '#fff' }}
            onClick={() => onSelectCharacter(selectedCharacter)}
          >
            <Sparkles size={14} /> Deschide biografia completă <ArrowRight size={14} />
          </button>

          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '0.6rem' }}>
              Conexiuni directe ({selectedCharRelations.length}):
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '420px', overflowY: 'auto' }}>
              {selectedCharRelations.map((rel, idx) => {
                if (!rel.other) return null;
                const meta = LINK_STYLES[rel.type] || LINK_STYLES.alliance;
                return (
                  <div
                    key={`${rel.other.id}-${idx}`}
                    onClick={() => setSelectedCharId(rel.other.id)}
                    style={{
                      padding: '0.6rem 0.75rem',
                      borderRadius: '10px',
                      background: 'rgba(8, 13, 25, 0.8)',
                      borderLeft: `3px solid ${meta.color}`,
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ fontSize: '0.72rem', color: meta.color, fontWeight: 600 }}>
                      {rel.labelRo}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
                      {rel.other.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
