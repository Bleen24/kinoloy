import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Film,
  BookOpen,
  Disc3,
  PlusCircle,
  Compass,
  Layers,
  Clock,
  Tv,
  Download
} from 'lucide-react';

const FEATURED_SERIES_PILLS = [
  { id: 'mad-men', title: 'Mad Men', meta: '7 Seasons • 92 Eps', accent: '#f59e0b' },
  { id: 'the-sopranos', title: 'The Sopranos', meta: '6 Seasons • 86 Eps', accent: '#ef4444' },
  { id: 'the-wire', title: 'The Wire', meta: '5 Seasons • 60 Eps', accent: '#38bdf8' },
  { id: 'severance', title: 'Severance', meta: '2 Seasons • 19 Eps', accent: '#10b981' },
  { id: 'andor', title: 'Andor', meta: '2 Seasons • 24 Eps', accent: '#f97316' }
];

const UPCOMING_SLOTS = [
  {
    slot: '03',
    title: 'History, Books & Maps',
    category: 'CHRONOLOGIES & LIBRARY',
    accent: '#f59e0b',
    Icon: BookOpen,
    description:
      'Reserved slot for historical timelines, interactive maps, biographies, and structured notes from essential books.'
  },
  {
    slot: '04',
    title: 'Music & Discographies',
    category: 'ALBUMS & SOUND',
    accent: '#a855f7',
    Icon: Disc3,
    description:
      'Reserved slot for landmark albums, artist evolutions, annotated discographies, and curated sonic collections.'
  },
  {
    slot: '05',
    title: 'Cinema & Directors',
    category: 'FILMOGRAPHIES & ESSAYS',
    accent: '#38bdf8',
    Icon: Film,
    description:
      'Reserved slot for auteur filmographies, visual motifs, essential watchlists, and personal cinema notes.'
  },
  {
    slot: '06',
    title: 'New Personal Project',
    category: 'OPEN MODULAR SLOT',
    accent: '#10b981',
    Icon: PlusCircle,
    description:
      'Open space ready to host the next interactive guide, collection, or hobby project.'
  }
];

export default function KinoLoyHub({
  onOpenStarWars,
  onOpenSeries,
  onOpenBackup,
  starWarsPct,
  seriesPct
}) {
  return (
    <div className="app-shell">
      {/* Top Bar — strictly Kino Loy */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <div className="brand" style={{ cursor: 'default' }}>
            <div
              className="brand-holocron"
              style={{
                background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.28), rgba(56, 189, 248, 0.16))',
                borderColor: '#f97316',
                color: '#fb923c',
                boxShadow: '0 0 18px rgba(249, 115, 22, 0.28)'
              }}
            >
              <Layers size={20} />
            </div>
            <div>
              <div
                className="brand-title"
                style={{
                  fontSize: '1.28rem',
                  letterSpacing: '-0.01em',
                  background: 'linear-gradient(90deg, #ffffff, #fdba74, #f97316)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Kino Loy
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button type="button" className="nav-tab" onClick={onOpenStarWars}>
              <Sparkles size={15} /> Star Wars Canon
            </button>
            <button type="button" className="nav-tab" onClick={() => onOpenSeries('all')}>
              <Tv size={15} /> Prestige Series
            </button>
            <button
              type="button"
              className="nav-stats-pill"
              style={{ cursor: 'pointer', color: '#f8fafc' }}
              onClick={onOpenBackup}
            >
              <Download size={14} color="var(--holo-cyan)" />
              <span>Backup</span>
            </button>
          </div>
        </div>
      </header>

      <main className="main-container">
        {/* Clean Hero */}
        <section
          className="hero-banner"
          style={{
            borderColor: 'rgba(249, 115, 22, 0.38)',
            background:
              'linear-gradient(135deg, rgba(15, 21, 36, 0.95) 0%, rgba(28, 16, 12, 0.88) 55%, rgba(12, 18, 32, 0.94) 100%)'
          }}
        >
          <div className="hero-grid">
            <div>
              <div className="hero-eyebrow" style={{ color: '#fb923c' }}>
                <Compass size={14} /> PERSONAL ARCHIVE • VISUAL GUIDES & HOBBIES
              </div>
              <h1 className="hero-title" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)' }}>
                Kino Loy
              </h1>
              <p className="hero-desc">
                An independent digital space for interactive chronologies, character dossiers, episode-by-episode television companions, and personal obsessions.
              </p>
            </div>

            <div className="hero-kpis">
              <div className="kpi-card" style={{ cursor: 'pointer' }} onClick={onOpenStarWars}>
                <div className="kpi-value" style={{ color: '#38bdf8' }}>#01</div>
                <div className="kpi-label">Star Wars Canon Holocron</div>
              </div>
              <div className="kpi-card" style={{ cursor: 'pointer' }} onClick={() => onOpenSeries('all')}>
                <div className="kpi-value" style={{ color: '#fb923c' }}>#02</div>
                <div className="kpi-label">5 Prestige TV Companions</div>
              </div>
              <div className="kpi-card" style={{ cursor: 'pointer' }} onClick={() => onOpenSeries('all')}>
                <div className="kpi-value">281</div>
                <div className="kpi-label">TV Episode Synopses</div>
              </div>
              <div className="kpi-card" style={{ cursor: 'pointer' }} onClick={onOpenStarWars}>
                <div className="kpi-value" style={{ color: '#34d399' }}>233</div>
                <div className="kpi-label">Clone Wars, Andor & Rebels Eps</div>
              </div>
            </div>
          </div>
        </section>

        {/* ACTIVE PROJECTS */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', letterSpacing: '0.08em', color: '#f8fafc' }}>
            ACTIVE MODULES
          </h2>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            2 live collections • 4 modular slots reserved
          </span>
        </div>

        {/* SLOT #01: STAR WARS HOLOCRON */}
        <div
          className="media-card"
          style={{
            borderColor: 'rgba(56, 189, 248, 0.5)',
            background: 'linear-gradient(135deg, rgba(13, 25, 48, 0.92), rgba(22, 18, 38, 0.88))',
            padding: '1.5rem',
            marginBottom: '1.35rem'
          }}
          onClick={onOpenStarWars}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span
                className="year-badge"
                style={{ background: 'rgba(16, 185, 129, 0.2)', borderColor: '#10b981', color: '#6ee7b7' }}
              >
                SLOT #01 • LIVE
              </span>
              <span className="year-badge">/star-wars</span>
              <span className="essential-badge">Visual Encyclopedia & Chronology</span>
            </div>

            <button
              type="button"
              className="watch-btn"
              style={{
                borderColor: 'var(--holo-cyan)',
                background: 'rgba(56, 189, 248, 0.18)',
                color: '#fff',
                padding: '0.55rem 1.05rem'
              }}
              onClick={(e) => {
                e.stopPropagation();
                onOpenStarWars();
              }}
            >
              Open Star Wars Holocron <ArrowRight size={15} />
            </button>
          </div>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.42rem', color: '#fff', marginTop: '0.75rem' }}>
            HOLOCRON // Star Wars Canon Visual Chronology
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: '0.45rem', maxWidth: '92ch' }}>
            Complete visual guide to the Star Wars Canon (Original Trilogy through New Republic, no Sequels): films, live-action, and animated series mapped onto the BBY/ABY axis, the official 134-entry chronological viewing order for <em>The Clone Wars</em>, the interleaved <em>Andor + Rebels → Rogue One</em> timeline, 31 character dossiers, network graph, and interactive Galactic Map.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1rem' }}>
            <span className="mini-entity-pill">19 Productions & Custom Posters</span>
            <span className="mini-entity-pill">134 Clone Wars Entries in Order</span>
            <span className="mini-entity-pill">31 Characters & Lineage Graph</span>
            <span className="mini-entity-pill">24 Planets Galactic Map</span>
            {starWarsPct > 0 && (
              <span className="mini-entity-pill" style={{ borderColor: '#10b981', color: '#6ee7b7' }}>
                Saved Progress: {starWarsPct}%
              </span>
            )}
          </div>
        </div>

        {/* SLOT #02: PRESTIGE SERIES (MAD MEN, SOPRANOS, THE WIRE, SEVERANCE, ANDOR) */}
        <div
          className="media-card"
          style={{
            borderColor: 'rgba(249, 115, 22, 0.5)',
            background: 'linear-gradient(135deg, rgba(28, 18, 15, 0.92), rgba(14, 21, 38, 0.92))',
            padding: '1.5rem',
            marginBottom: '1.75rem'
          }}
          onClick={() => onOpenSeries('all')}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span
                className="year-badge"
                style={{ background: 'rgba(16, 185, 129, 0.2)', borderColor: '#10b981', color: '#6ee7b7' }}
              >
                SLOT #02 • LIVE
              </span>
              <span className="year-badge">/series</span>
              <span className="essential-badge">Characters & 281 Episode Synopses</span>
            </div>

            <button
              type="button"
              className="watch-btn"
              style={{
                borderColor: '#fb923c',
                background: 'rgba(249, 115, 22, 0.2)',
                color: '#fff',
                padding: '0.55rem 1.05rem'
              }}
              onClick={(e) => {
                e.stopPropagation();
                onOpenSeries('all');
              }}
            >
              Open Series Companion <ArrowRight size={15} />
            </button>
          </div>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.42rem', color: '#fff', marginTop: '0.75rem' }}>
            PRESTIGE TELEVISION // Character Presentations & Complete Episode Guides
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: '0.45rem', maxWidth: '92ch' }}>
            In-depth companion cards for five landmark television dramas — featuring main cast & character profiles at the top of every series card followed by season-by-season synopses for every single episode: <em>Mad Men</em> (92), <em>The Sopranos</em> (86), <em>The Wire</em> (60), <em>Severance</em> (19), and <em>Andor</em> (24).
          </p>

          {/* Direct Jump Buttons to Individual Shows */}
          <div
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginTop: '1rem' }}
            onClick={(e) => e.stopPropagation()}
          >
            {FEATURED_SERIES_PILLS.map((s) => (
              <button
                key={s.id}
                type="button"
                className="filter-chip"
                style={{
                  borderColor: `color-mix(in srgb, ${s.accent} 55%, transparent)`,
                  color: '#fff',
                  background: `color-mix(in srgb, ${s.accent} 14%, rgba(15,23,42,0.85))`
                }}
                onClick={() => onOpenSeries(s.id)}
              >
                <Tv size={13} color={s.accent} />
                <strong>{s.title}</strong>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.74rem' }}>({s.meta})</span>
              </button>
            ))}
            {seriesPct > 0 && (
              <span className="mini-entity-pill" style={{ borderColor: '#10b981', color: '#6ee7b7' }}>
                Saved Progress: {seriesPct}%
              </span>
            )}
          </div>
        </div>

        {/* FUTURE SLOTS */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', letterSpacing: '0.08em', color: '#cbd5e1' }}>
            UPCOMING SLOTS
          </h2>
        </div>

        <div className="cards-grid">
          {UPCOMING_SLOTS.map(({ slot, title, category, accent, Icon, description }) => (
            <div
              key={slot}
              className="entity-card"
              style={{
                '--accent': accent,
                cursor: 'default',
                borderStyle: 'dashed',
                opacity: 0.9
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.12em',
                      color: accent,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '6px',
                      border: `1px solid color-mix(in srgb, ${accent} 45%, transparent)`,
                      background: `color-mix(in srgb, ${accent} 12%, transparent)`
                    }}
                  >
                    SLOT #{slot} • COMING SOON
                  </span>
                  <Icon size={20} color={accent} />
                </div>

                <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-display)', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
                  {category}
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.18rem', color: '#f1f5f9', marginTop: '0.2rem', marginBottom: '0.55rem' }}>
                  {title}
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{description}</p>
              </div>

              <div
                style={{
                  marginTop: '1rem',
                  paddingTop: '0.7rem',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-muted)'
                }}
              >
                <Clock size={13} /> Reserved slot in Kino Loy
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
