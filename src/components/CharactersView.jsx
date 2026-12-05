import React, { useMemo, useState } from 'react';
import { Search, Shield, Sparkles, Users, Film } from 'lucide-react';
import { CHARACTERS } from '../data/charactersAndPlanets';
import { MEDIA_PRODUCTIONS } from '../data/erasAndMedia';

const ALIGNMENT_FILTERS = [
  { id: 'all', label: 'All Characters' },
  { id: 'jedi', label: 'Jedi & Light Side' },
  { id: 'rebel', label: 'Rebel Alliance & Resistance' },
  { id: 'mandalorian', label: 'Mandalorians & Honor' },
  { id: 'sith', label: 'Sith & Dark Side' },
  { id: 'empire', label: 'Galactic Empire & ISB' }
];

export default function CharactersView({ onSelectCharacter, onSelectMedia }) {
  const [alignment, setAlignment] = useState('all');
  const [mediaFilter, setMediaFilter] = useState('all');
  const [search, setSearch] = useState('');

  const characterAppearances = useMemo(() => {
    const map = {};
    CHARACTERS.forEach((c) => {
      map[c.id] = MEDIA_PRODUCTIONS.filter((m) => m.characterIds.includes(c.id));
    });
    return map;
  }, []);

  const filteredCharacters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CHARACTERS.filter((c) => {
      if (alignment !== 'all' && c.alignment !== alignment) return false;
      if (mediaFilter !== 'all') {
        const mediaObj = MEDIA_PRODUCTIONS.find((m) => m.id === mediaFilter);
        if (!mediaObj || !mediaObj.characterIds.includes(c.id)) return false;
      }
      if (q) {
        const hay = `${c.name} ${c.titleRo} ${c.faction} ${c.species} ${c.homeworld} ${c.bioRo}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [alignment, mediaFilter, search]);

  const getInitials = (name) =>
    name
      .replace(/\(.*\)/, '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

  return (
    <div>
      <div className="controls-panel">
        <div className="controls-row">
          <div className="search-box">
            <Search size={17} />
            <input
              type="text"
              className="search-input"
              placeholder="Search character, species, homeworld, or faction (e.g. Luthen, Chiss, Mandalore, 501st)..."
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
                {m.title} ({m.chronologyLabel})
              </option>
            ))}
          </select>
        </div>

        <div className="chip-group">
          {ALIGNMENT_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-chip ${alignment === f.id ? 'active' : ''}`}
              onClick={() => setAlignment(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        <Users size={15} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
        <strong>{filteredCharacters.length}</strong> Canon characters • Click any card for full biography, relationships, and chronological appearances.
      </div>

      <div className="cards-grid">
        {filteredCharacters.map((char) => {
          const appearances = characterAppearances[char.id] || [];
          return (
            <div
              key={char.id}
              className="entity-card"
              style={{ '--accent': char.color }}
              onClick={() => onSelectCharacter(char)}
            >
              <div>
                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center', marginBottom: '0.8rem' }}>
                  <div className="entity-avatar" style={{ '--accent': char.color }}>
                    {getInitials(char.name)}
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.12rem', color: 'var(--text-strong)', lineHeight: 1.2 }}>
                      {char.name}
                    </h3>
                    <div style={{ fontSize: '0.78rem', color: char.color, fontWeight: 600, marginTop: '0.15rem' }}>
                      {char.titleRo}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.7rem', fontSize: '0.74rem' }}>
                  <span className="mini-entity-pill">
                    <Shield size={11} /> {char.faction}
                  </span>
                  <span className="mini-entity-pill">
                    <Sparkles size={11} /> {char.species} • {char.homeworld}
                  </span>
                </div>

                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {char.bioRo}
                </p>

                <div
                  style={{
                    marginTop: '0.75rem',
                    fontSize: '0.78rem',
                    fontStyle: 'italic',
                    color: 'var(--text-body-bright)',
                    borderLeft: `2px solid ${char.color}`,
                    paddingLeft: '0.6rem'
                  }}
                >
                  {char.keyQuote}
                </div>
              </div>

              <div style={{ marginTop: '0.95rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }} onClick={(e) => e.stopPropagation()}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Film size={12} /> Appears in {appearances.length} productions:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {appearances.slice(0, 4).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className="mini-entity-pill"
                      onClick={() => onSelectMedia(m)}
                    >
                      {m.title.replace('Star Wars: ', '').replace(/\(.*\)/, '').trim()}
                    </button>
                  ))}
                  {appearances.length > 4 && (
                    <span
                      className="mini-entity-pill"
                      onClick={() => onSelectCharacter(char)}
                      style={{ color: 'var(--holo-cyan-text)' }}
                    >
                      +{appearances.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
