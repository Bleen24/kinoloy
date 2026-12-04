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
  Clock
} from 'lucide-react';

const UPCOMING_SLOTS = [
  {
    slot: '02',
    title: 'Cinema & Seriale Cult',
    category: 'FILMOGRAFII & ANALIZE VIZUALE',
    accent: '#38bdf8',
    Icon: Film,
    description:
      'Slot rezervat pentru regizori, cronologii de francize, liste personale de filme esențiale și conexiuni vizuale între opere.'
  },
  {
    slot: '03',
    title: 'Istorie, Cărți & Hărți',
    category: 'CRONOLOGII & BIBLIOTECĂ',
    accent: '#f59e0b',
    Icon: BookOpen,
    description:
      'Slot rezervat pentru epoci istorice, hărți interactive, biografii și notițe vizuale din cărțile preferate.'
  },
  {
    slot: '04',
    title: 'Muzică & Discografii',
    category: 'ALBUME & SUNET',
    accent: '#a855f7',
    Icon: Disc3,
    description:
      'Slot rezervat pentru albume fundamentale, evoluția trupelor și artiștilor preferați și selecții audio comentate.'
  },
  {
    slot: '05',
    title: 'Proiect Personal Nou',
    category: 'SLOT MODULAR DISPONIBIL',
    accent: '#10b981',
    Icon: PlusCircle,
    description:
      'Spațiu deschis în laboratorul Kino Loy — gata să găzduiască următorul hobby, colecție sau experiment interactiv.'
  }
];

export default function KinoLoyHub({ onOpenStarWars, starWarsStats }) {
  return (
    <div className="app-shell">
      {/* Top Minimal Hub Bar */}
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
                  background: 'linear-gradient(90deg, #ffffff, #fdba74, #f97316)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                KINO LOY
              </div>
              <div className="brand-subtitle">Proiecte Personale • Enciclopedii Vizuale • Hobbies</div>
            </div>
          </div>

          <div className="nav-stats-pill">
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981' }} />
            <span>1 Proiect Activ • 4 Sloturi Pregătite</span>
          </div>
        </div>
      </header>

      <main className="main-container">
        {/* Kino Loy Hero */}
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
                <Compass size={14} /> UNIT 5-2-D // „ONE WAY OUT” • ARHIVA PERSONALĂ
              </div>
              <h1 className="hero-title" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.5rem)' }}>
                KINO LOY — Spațiul Proiectelor și Pasiunilor Mele
              </h1>
              <p className="hero-desc">
                Un laborator digital independent în care adun aplicații vizuale, cronologii interactive, hărți și enciclopedii dedicate universurilor, cărților, filmelor și subiectelor care mă pasionează.
              </p>
            </div>

            <div
              style={{
                background: 'rgba(7, 11, 20, 0.82)',
                border: '1px solid rgba(249, 115, 22, 0.32)',
                borderRadius: '14px',
                padding: '1.25rem'
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.72rem', color: '#fb923c', letterSpacing: '0.14em' }}>
                ULTIMA LANSARE ÎN HUB
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: '#fff', marginTop: '0.25rem' }}>
                #01 • HOLOCRON: Star Wars Canon
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.3rem', marginBottom: '0.9rem' }}>
                Axa BBY → ABY, toate cele 134 episoade <em>Clone Wars</em> în ordine cronologică și sincronizarea <em>Andor + Rebels → Rogue One</em>.
              </p>
              <button
                type="button"
                className="watch-btn"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  padding: '0.68rem 1rem',
                  background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.26), rgba(56, 189, 248, 0.2))',
                  borderColor: '#fb923c',
                  color: '#fff',
                  fontSize: '0.88rem'
                }}
                onClick={onOpenStarWars}
              >
                <Sparkles size={16} /> Intră în Holocronul Star Wars <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* Section Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', letterSpacing: '0.08em', color: '#f8fafc' }}>
            COLECȚII & MODULE INTERACTIVE
          </h2>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Structură modulară — fiecare proiect are propria rută dedicată
          </span>
        </div>

        {/* Featured Active Slot #01 */}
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
                SLOT #01 • ONLINE
              </span>
              <span className="year-badge">/star-wars</span>
              <span className="essential-badge">Enciclopedie Vizuală & Tracker</span>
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
              Deschide Aplicația <ArrowRight size={15} />
            </button>
          </div>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: '#fff', marginTop: '0.75rem' }}>
            HOLOCRON // Cronologia & Enciclopedia Universului Star Wars (Canon)
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: '0.45rem', maxWidth: '90ch' }}>
            Ghid vizual complet al Canonului Star Wars (fără Sequels): filme, seriale live-action și animații așezate exact pe axa BBY/ABY, ordinea cronologică oficială pentru <em>The Clone Wars</em> (134 intrări), ghidul intercalat <em>Andor + Star Wars Rebels → Rogue One</em>, 31 de personaje cu graful relațiilor Maestru–Ucenic și harta galactică a planetelor.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1rem' }}>
            <span className="mini-entity-pill">19 Producții cu Postere Ilustrate</span>
            <span className="mini-entity-pill">134 Episoade Clone Wars</span>
            <span className="mini-entity-pill">99 Episoade Andor & Rebels</span>
            <span className="mini-entity-pill">31 Personaje & Rețea Vizuală</span>
            <span className="mini-entity-pill">24 Planete pe Harta Galactică</span>
            {starWarsStats > 0 && (
              <span className="mini-entity-pill" style={{ borderColor: '#10b981', color: '#6ee7b7' }}>
                Progresul tău salvat: {starWarsStats}%
              </span>
            )}
          </div>
        </div>

        {/* Future Slots Grid */}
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
                    SLOT #{slot} • ÎN CURÂND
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
                <Clock size={13} /> Slot pregătit în arhitectura Kino Loy
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
