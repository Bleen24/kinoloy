import { tr, language } from '../i18n'
import { pages, stationCover, dioramaCover, miraslauCover, worldHistoryCover } from '../seo'
import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Film,
  BookOpen,
  Disc3,
  PlusCircle,
  Anchor,
  Compass,
  Layers,
  Clock,
  Tv,
  Download,
  Sun,
  Moon,
  Leaf,
  TrainFront,
  Landmark,
  Box,
  Ship,
  Languages,
  Globe,
  Gamepad2
} from 'lucide-react';

import { MEDIA_PRODUCTIONS } from '../data/erasAndMedia';

const FEATURED_SERIES_PILLS = [
  { id: 'mad-men', title: 'Mad Men', meta: '7 Seasons • 92 Eps', accent: '#d97706' },
  { id: 'the-sopranos', title: 'The Sopranos', meta: '6 Seasons • 86 Eps', accent: '#dc2626' },
  { id: 'the-wire', title: 'The Wire', meta: '5 Seasons • 60 Eps', accent: '#0284c7' },
  { id: 'severance', title: 'Severance', meta: '2 Seasons • 19 Eps', accent: '#059669' },
  { id: 'true-detective', title: 'True Detective', meta: 'Season 1 • 8 Eps', accent: '#d97706' },
  { id: 'andor', title: 'Andor', meta: '2 Seasons • 24 Eps', accent: '#ea580c' },
  { id: 'clone-wars-tv', title: 'The Clone Wars', meta: '7 Seasons • 133 Eps', accent: '#0284c7' },
  { id: 'rebels-tv', title: 'Star Wars Rebels', meta: '4 Seasons • 75 Eps', accent: '#9333ea' },
  { id: 'the-mandalorian', title: 'The Mandalorian', meta: '3 Seasons • 24 Eps', accent: '#64748b' },
  { id: 'star-trek-tng', title: 'Star Trek: TNG', meta: '7 Seasons • 178 Eps', accent: '#0284c7' },
  { id: 'seinfeld', title: 'Seinfeld', meta: '9 Seasons • 180 Eps', accent: '#ca8a04' },
  { id: 'the-office-us', title: 'The Office (US)', meta: '9 Seasons • 186 Eps', accent: '#0ea5e9' },
  { id: 'twin-peaks', title: 'Twin Peaks', meta: 'S1–S3 + Film • 49 Eps', accent: '#e11d48' },
  { id: 'mindhunter', title: 'Mindhunter', meta: '2 Seasons • 19 Eps', accent: '#64748b' },
  { id: 'band-of-brothers', title: 'Band of Brothers', meta: 'Miniseries • 10 Eps', accent: '#65a30d' },
  { id: 'moonlighting', title: 'Moonlighting', meta: '5 Seasons • 66 Eps', accent: '#db2777' },
  { id: 'columbo', title: 'Columbo (68–78)', meta: '2 Pilots + 7 Seasons • 45 Eps', accent: '#b45309' },
  { id: 'twilight-zone', title: 'The Twilight Zone', meta: 'Seasons 1–2 • 65 Eps', accent: '#7c3aed' },
  { id: 'mash', title: 'M*A*S*H', meta: '11 Seasons • 251 Eps', accent: '#a3c95d' },
  { id: 'quantum-leap', title: 'Quantum Leap (1989)', meta: '5 Seasons • 97 Eps', accent: '#38bdf8' },
  { id: 'veep', title: 'Veep', meta: '7 Seasons • 65 Eps', accent: '#fb7185' }
];

const UPCOMING_SLOTS = [
  {
    slot: '04',
    title: 'Music & Discographies',
    category: 'ALBUMS & SOUND',
    accent: '#9333ea',
    Icon: Disc3,
    description:
      'Reserved slot for landmark albums, artist evolutions, annotated discographies, and curated sonic collections.'
  },
  {
    slot: '05',
    title: 'Cinema & Directors',
    category: 'FILMOGRAPHIES & ESSAYS',
    accent: '#0284c7',
    Icon: Film,
    description:
      'Reserved slot for auteur filmographies, visual motifs, essential watchlists, and personal cinema notes.'
  },
  {
    slot: '06',
    title: 'New Personal Project',
    category: 'OPEN MODULAR SLOT',
    accent: '#059669',
    Icon: PlusCircle,
    description:
      'Open space ready to host the next interactive guide, collection, or hobby project.'
  }
];

export default function KinoLoyHub({
  onPushboats,
  onTrains,
  onStations,
  onDioramas,
  onJapan,
  onRomania,
  onSea,
  onBattles,
  onVietnam,
  onBucuresti,
  onIndoeuropeana,
  onMiraslau,
  onWorldHistory,
  onOpenStarWars,
  onOpenProduction,
  onOpenSeries,
  onOpenBackup,
  theme,
  onToggleTheme,
  starWarsPct,
  seriesPct
}) {
  const stations = {
    key: 'stations', go: onStations, imgs: [stationCover], accent: '#e2b470',
    eyebrow: tr("Arhitectură feroviară"), title: pages.stations[1],
    text: tr("De la copertina de fontă din Giurgiu la acoperișul sculptural din Predeal, în diorame de amurg.")
  }
  const dioramas = {
    key: 'dioramas', go: onDioramas, imgs: [dioramaCover], accent: '#7ecac2',
    eyebrow: tr("Locuri în miniatură"), title: pages.dioramas[1],
    text: tr("De la Turnul cu Ceas din Giurgiu la tramvaiele din Obor și biserica de lemn din IOR, la amurg.")
  }
  return (
    <div className="app-shell">
      {/* Top Bar — strictly Kino Loy */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <div className="brand" style={{ cursor: 'default' }}>
            <div
              className="brand-holocron"
              style={{
                background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.2), rgba(56, 189, 248, 0.14))',
                borderColor: 'var(--rebel-orange)',
                color: 'var(--rebel-orange)'
              }}
            >
              <Layers size={20} />
            </div>
            <div>
              <div className="brand-title warm" style={{ fontSize: '1.28rem' }}>
                Kino Loy
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
            <button type="button" className="nav-tab" onClick={onOpenStarWars}>
              <Sparkles size={15} /> Star Wars Canon
            </button>
            <button type="button" className="nav-tab" onClick={() => onOpenSeries('all')}>
              <Tv size={15} /> Prestige Series
            </button>
            <button type="button" className="nav-tab" onClick={onMiraslau}>
              <Gamepad2 size={15} /> {tr("Mirăslău")}
            </button>
            <button type="button" className="nav-tab" onClick={onWorldHistory}>
              <Globe size={15} /> {tr("Istoria lumii")}
            </button>
            <button type="button" className="nav-tab" onClick={onSea}>
              <Compass size={15} /> {tr("Navigație")}
            </button>
            <button type="button" className="nav-tab" onClick={onBattles}>
              <Anchor size={15} /> {tr("Mari Bătălii Navale")}
            </button>
            <button type="button" className="nav-tab" onClick={onPushboats}>
              <Ship size={15} /> {tr("Împingătoare")}
            </button>
            <button type="button" className="nav-tab" onClick={onTrains}><TrainFront size={15} /> {tr("Trenuri")}</button>
            <button type="button" className="nav-tab" onClick={onJapan}><BookOpen size={15} /> {tr("Japonia")}</button>
            <button type="button" className="nav-tab" onClick={onRomania}><BookOpen size={15} /> {tr("România")}</button>
            <button type="button" className="nav-tab" onClick={onVietnam}>
              <BookOpen size={15} /> Vietnam
            </button>
            <button type="button" className="nav-tab" onClick={onStations}><Landmark size={15} /> {stations.title}</button>
            <button type="button" className="nav-tab" onClick={onDioramas}><Box size={15} /> {dioramas.title}</button>
            <button type="button" className="nav-tab" onClick={onIndoeuropeana}>
              <Languages size={15} /> {tr("Indo-europeana")}
            </button>
            <button type="button" className="nav-tab" onClick={onBucuresti}>
              <Leaf size={15} /> {tr("București")}
            </button>
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to Warm Editorial Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={15} color="#fbbf24" /> : <Moon size={15} color="#0284c7" />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <button
              type="button"
              className="nav-stats-pill"
              style={{ cursor: 'pointer' }}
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
        <section className="hero-banner warm-hero">
          <div className="hero-grid" style={{ gridTemplateColumns: '1fr' }}>
            <div>
              <div className="hero-eyebrow" style={{ color: 'var(--rebel-orange-text)' }}>
                <Compass size={14} /> PERSONAL ARCHIVE • VISUAL GUIDES & HOBBIES
              </div>
              <h1 className="hero-title" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)' }}>
                Kino Loy
              </h1>
              <p className="hero-desc" lang="en">
                An independent digital space for interactive chronologies, character dossiers, episode-by-episode television companions, historical atlases, and personal obsessions.
              </p>
              <p className="ai-note" lang={language}>
                {tr("Omul cu ideile și prompturile:")} <strong>Mirel Axinte</strong><br />
                {tr("Am folosit instrumente AI (Gemini, Claude și ChatGPT) pentru documentare, generarea imaginilor și scrierea codului site-ului.")}
              </p>
            </div>

          </div>
        </section>

        <nav className="hub-sections" aria-label={tr("Secțiuni")}>
          {[
            { key: 'star-wars', go: onOpenStarWars, imgs: ['a-new-hope', 'empire-strikes-back', 'andor'].map(id => `/holocron/${id}.webp`), eyebrow: 'Star Wars Canon', title: 'Holocron', text: `${MEDIA_PRODUCTIONS.length} ${tr("producții, cronologie BBY/ABY, personaje și harta galaxiei.")}`, accent: 'var(--holo-cyan)' },
            { key: 'series', go: () => onOpenSeries('all'), imgs: ['mad-men', 'the-sopranos', 'the-wire'].map(id => `/prints/${id}.webp`), eyebrow: tr("Televiziune"), title: 'Prestige Series', text: `${FEATURED_SERIES_PILLS.length} ${tr("seriale, personaje și 1.732 de episoade rezumate.")}`, accent: 'var(--rebel-orange)' },
            { key: 'miraslau', go: onMiraslau, imgs: [miraslauCover], eyebrow: tr("Simulator fluvial 3D"), title: tr("Mirăslău — Dunărea dintre Giurgiu și Ruse"), text: tr("Un împingător de 2 × 1.200 CP, opt barje și 14 km de Dunăre între Giurgiu și Ruse — prezentarea jocului, manualul complet și comenzile de navigație."), accent: '#c94a38' },
            { key: 'world-history', go: onWorldHistory, imgs: [worldHistoryCover], eyebrow: tr("Fotografie & Dioramă"), title: tr("Istoria lumii"), text: tr("Marile salturi ale civilizației umane, în cadre documentare 35mm și diorame de muzeu pe soclu de nuc."), accent: '#b08b4f' },
            { key: 'sea', go: onSea, imgs: ['/navigatie/images/hero-navigatie.webp'], eyebrow: tr("Istorie maritimă"), title: tr("Istoria navigației"), text: tr("Nave, instrumente, navigatori și culturi legate de mare."), accent: '#38bdf8' },
            { key: 'battles', go: onBattles, imgs: ['/batalii-navale/images/hero-batalii-navale.webp'], eyebrow: tr("Istorie maritimă"), title: tr("Mari Bătălii Navale"), text: tr("Planșe, hărți tactice și navomodele din istoria confruntărilor pe mare."), accent: '#e97b59' },
            { key: 'pushboats', go: onPushboats, imgs: ['/impingatoare/images/oltenita-2400cp-r809.webp'], eyebrow: tr("Navigație fluvială"), title: tr("Împingătoare fluviale"), text: tr("De la Mississippi la Dunăre și propulsia verde — fotografii, navomodele și profiluri tehnice."), accent: '#38bdf8' },
            { key: 'trains', go: onTrains, imgs: ['/trenuri/images/lner-mallard-1938.webp'], eyebrow: tr("Istorie feroviară"), title: tr("Istoria trenurilor"), text: tr("De la prima cursă cu abur la Shinkansen, TGV, Maglev și România pe șine — în fotografii și machete de muzeu."), accent: '#c97a40' },
            { key: 'japan', go: onJapan, imgs: ['/japonia/images/hero-japonia.webp'], eyebrow: tr("Japonia · 1180–1877"), title: tr("Istoria Japoniei"), text: tr("De la Genpei la Restaurația Meiji, în planșe și artefacte."), accent: '#e97b59' },
            { key: 'romania', go: onRomania, imgs: ['/romania-miniaturi/images/hero-romania-miniaturi.webp'], eyebrow: tr("Miniaturi · DBA / DBM"), title: tr("Istoria României în miniaturi"), text: tr("Bătălii reconstituite pe masa de joc la 15 și 28 mm."), accent: '#dca75b' },
            { key: 'vietnam', go: onVietnam, imgs: ['/img/vietnam/cover.webp'], eyebrow: tr("Istorie și hărți"), title: 'Vietnam 1954–1975', text: tr("Atlas interactiv cu bătălii, operațiuni și unități pe harta Indochinei."), accent: '#ba8c55' },
            stations,
            dioramas,
            { key: 'indoeuropeana', go: onIndoeuropeana, imgs: ['/img/indoeuropeana/cover.webp'], eyebrow: tr("Limbi și cuvinte"), title: tr("Rădăcini indo-europene"), text: tr("Orice cuvânt, urmărit până la rădăcina lui de acum 6.000 de ani și pe hartă."), accent: '#e0b060' },
            { key: 'bucuresti', go: onBucuresti, imgs: ['/img/bucuresti/ateneul-roman-300.webp'], eyebrow: tr("Atlas speculativ"), title: tr("București post-apocaliptic"), text: tr("Orașul din satelit, cu 17 locuri văzute peste 300 și 1000 de ani."), accent: '#9ee37d' },
          ].map(c => (
            <a key={c.key} href={pages[c.key][0]} className="hub-section" onClick={event => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
              event.preventDefault()
              c.go()
            }} style={{ '--accent': c.accent }}>
              <span className={'hub-section-pic' + (c.imgs.length > 1 ? ' trio' : '')}>
                {c.imgs.map(src => <img key={src} src={src} alt="" loading="lazy" />)}
              </span>
              <span className="hub-section-body">
                <small>{c.eyebrow}</small>
                <b>{c.title}</b>
                <span>{c.text}</span>
                <strong>{tr("Deschide")} <ArrowRight size={14} /></strong>
              </span>
            </a>
          ))}
        </nav>

        {/* ACTIVE PROJECTS */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', letterSpacing: '0.04em', color: 'var(--text-strong)' }}>
            ACTIVE MODULES
          </h2>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            {Object.keys(pages).length - 1} live collections
          </span>
        </div>

        {/* SLOT #01: STAR WARS HOLOCRON */}
        <div
          className="media-card"
          style={{
            borderColor: 'color-mix(in srgb, var(--holo-cyan) 48%, var(--border-subtle))',
            padding: '1.5rem',
            marginBottom: '1.35rem'
          }}
          onClick={onOpenStarWars}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span
                className="year-badge"
                style={{
                  background: 'color-mix(in srgb, var(--saber-green) 16%, transparent)',
                  borderColor: 'var(--saber-green)',
                  color: 'var(--saber-green-text)'
                }}
              >
                LIVE
              </span>
              <span className="year-badge">/star-wars</span>
              <span className="essential-badge">Visual Encyclopedia & Chronology</span>
            </div>

            <button
              type="button"
              className="watch-btn"
              style={{
                borderColor: 'var(--holo-cyan)',
                background: 'color-mix(in srgb, var(--holo-cyan) 14%, var(--bg-elevated))',
                color: 'var(--text-strong)',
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

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.42rem', color: 'var(--text-strong)', marginTop: '0.75rem' }}>
            HOLOCRON // Star Wars Canon Visual Chronology
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: '0.45rem', maxWidth: '92ch' }}>
            Complete visual guide to the Star Wars Canon (Original Trilogy through New Republic, no Sequels): films, live-action, and animated series mapped onto the BBY/ABY axis, the official 134-entry chronological viewing order for <em>The Clone Wars</em>, the interleaved <em>Andor + Rebels → Rogue One</em> timeline, 31 character dossiers, network graph, and interactive Galactic Map.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1rem' }}>
            <span className="mini-entity-pill">{MEDIA_PRODUCTIONS.length} Illustrated Productions</span>
            <span className="mini-entity-pill">134 Clone Wars Entries in Order</span>
            <span className="mini-entity-pill">31 Characters & Lineage Graph</span>
            <span className="mini-entity-pill">24 Planets Galactic Map</span>
            {starWarsPct > 0 && (
              <span className="mini-entity-pill" style={{ borderColor: 'var(--saber-green)', color: 'var(--saber-green-text)' }}>
                Saved Progress: {starWarsPct}%
              </span>
            )}
          </div>
          <div className="print-grid holocron-grid" onClick={(event) => event.stopPropagation()}>
            {MEDIA_PRODUCTIONS.map((item) => (
              <button key={item.id} type="button" title={item.title}
                onClick={() => onOpenProduction(item)}>
                <img src={`/holocron/${item.id}.webp`} alt="" width="600" height="840" loading="lazy" />
                <strong>{item.title.replace(/^Star Wars: (Episode [IV]+ – )?/, '').replace(': A Star Wars Story', '').replace(' (Film + Seasons 1–7)', '')}</strong>
                <small>{item.chronologyLabel}</small>
              </button>
            ))}
          </div>
        </div>

        {/* SLOT #02: PRESTIGE SERIES */}
        <div
          className="media-card"
          style={{
            borderColor: 'color-mix(in srgb, var(--rebel-orange) 48%, var(--border-subtle))',
            padding: '1.5rem',
            marginBottom: '1.75rem'
          }}
          onClick={() => onOpenSeries('all')}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span
                className="year-badge"
                style={{
                  background: 'color-mix(in srgb, var(--saber-green) 16%, transparent)',
                  borderColor: 'var(--saber-green)',
                  color: 'var(--saber-green-text)'
                }}
              >
                LIVE
              </span>
              <span className="year-badge">/series</span>
              <span className="essential-badge">Characters & 1,732 Episode Synopses</span>
            </div>

            <button
              type="button"
              className="watch-btn"
              style={{
                borderColor: 'var(--rebel-orange)',
                background: 'color-mix(in srgb, var(--rebel-orange) 14%, var(--bg-elevated))',
                color: 'var(--text-strong)',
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

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.42rem', color: 'var(--text-strong)', marginTop: '0.75rem' }}>
            PRESTIGE TELEVISION // Character Presentations & Complete Episode Guides
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: '0.45rem', maxWidth: '92ch' }}>
            In-depth companion cards for twenty-one landmark television series — featuring main cast & character profiles at the top of every series card followed by complete synopses for every episode: <em>Mad Men</em> (92), <em>The Sopranos</em> (86), <em>The Wire</em> (60), <em>Severance</em> (19), <em>True Detective</em> Season 1 (8), <em>Andor</em> (24), <em>Star Wars: The Clone Wars</em> (133), <em>Star Wars Rebels</em> (75), <em>The Mandalorian</em> (24), <em>Star Trek: The Next Generation</em> (178), <em>Seinfeld</em> (180), <em>The Office (US)</em> (186), <em>Twin Peaks</em> S1–S3 + <em>Fire Walk with Me</em> (49), <em>Mindhunter</em> (19), <em>Band of Brothers</em> (10), <em>Moonlighting</em> (66), <em>Columbo</em> 1968–1978 (45), <em>The Twilight Zone</em> Seasons 1–2 (65), <em>M*A*S*H</em> (251), <em>Quantum Leap</em> (97), and <em>Veep</em> (65).
          </p>

          {/* Direct Jump Buttons to Individual Shows */}
          <div onClick={(e) => e.stopPropagation()}>
            <div className="print-grid">
              {FEATURED_SERIES_PILLS.map((s) => (
                <button key={s.id} type="button" onClick={() => onOpenSeries(s.id)}
                  title={s.meta} style={{ '--print-accent': s.accent }}>
                  <img src={`/prints/${s.id}.webp`} width="600" height="840" alt="" loading="lazy" />
                  <strong>{s.title}</strong>
                  <small>{s.meta}</small>
                </button>
              ))}
            </div>
            {seriesPct > 0 && (
              <span className="mini-entity-pill" style={{ borderColor: 'var(--saber-green)', color: 'var(--saber-green-text)' }}>
                Saved Progress: {seriesPct}%
              </span>
            )}
          </div>
        </div>

        <button type="button" className="vn-hub" onClick={onMiraslau}>
          <img src={miraslauCover} alt="" loading="lazy" />
          <span>
            <small>{tr("SIMULATOR FLUVIAL 3D · DUNĂREA GIURGIU–RUSE")}</small>
            <b>{tr("Mirăslău — Dunărea dintre Giurgiu și Ruse")}</b>
            <span>{tr("Un împingător de 2 × 1.200 CP, opt barje și 14 km de Dunăre între Giurgiu și Ruse — prezentarea jocului, manualul complet și comenzile de navigație.")}</span>
            <strong>{tr("Deschide prezentarea & manualul →")}</strong>
          </span>
        </button>
        <button type="button" className="vn-hub" onClick={onWorldHistory}>
          <img src={worldHistoryCover} alt="" loading="lazy" />
          <span>
            <small>{tr("CRONOLOGIE UNIVERSALĂ · FOTOGRAFIE & DIORAMĂ")}</small>
            <b>{tr("Istoria lumii — Fotografie & Dioramă")}</b>
            <span>{tr("Marile salturi ale civilizației umane, văzute în dublă perspectivă: cadre fotorealiste de documentar 35mm și diorame de muzeu pe soclu de nuc.")}</span>
            <strong>{tr("Explorează cronologia →")}</strong>
          </span>
        </button>
        <button type="button" className="vn-hub" onClick={onSea}>
          <img src="/navigatie/images/hero-navigatie.webp" alt="" loading="lazy" />
          <span>
            <small>{tr("ISTORIE MARITIMĂ")}</small>
            <b>{tr("Istoria navigației")}</b>
            <span>{tr("Nave, instrumente, navigatori și culturi legate de mare.")}</span>
            <strong>{tr("Explorează cronologia →")}</strong>
          </span>
        </button>
        <button type="button" className="vn-hub" onClick={onBattles}>
          <img src="/batalii-navale/images/hero-batalii-navale.webp" alt="" loading="lazy" />
          <span>
            <small>{tr("ISTORIE MARITIMĂ")}</small>
            <b>{tr("Mari Bătălii Navale")}</b>
            <span>{tr("Planșe, hărți tactice și navomodele din istoria confruntărilor pe mare.")}</span>
            <strong>{tr("Explorează bătăliile →")}</strong>
          </span>
        </button>
        <button type="button" className="vn-hub" onClick={onPushboats}>
          <img src="/impingatoare/images/oltenita-2400cp-r809.webp" alt="" loading="lazy" />
          <span>
            <small>{tr("NAVIGAȚIE FLUVIALĂ · FOTOGRAFII, NAVOMODELE & PROFILURI")}</small>
            <b>{tr("Istoria împingătoarelor fluviale")}</b>
            <span>{tr("De la giganții de pe Mississippi la seriile românești de pe Dunăre — fotografii documentare, navomodele și profiluri tehnice.")}</span>
            <strong>{tr("Explorează flota →")}</strong>
          </span>
        </button>
        <button type="button" className="vn-hub" onClick={onTrains}>
          <img src="/trenuri/images/lner-mallard-1938.webp" alt="" loading="lazy" />
          <span>
            <small>{tr("ISTORIE FEROVIARĂ · FOTOGRAFII & MACHETE")}</small>
            <b>{tr("Istoria trenurilor")}</b>
            <span>{tr("De la prima cursă cu abur din Țara Galilor (1804) până la viteza extremă — fotografii de epocă și machete feroviare de muzeu.")}</span>
            <strong>{tr("Explorează cronologia →")}</strong>
          </span>
        </button>
        <button type="button" className="vn-hub" onClick={onJapan}>
          <img src="/japonia/images/hero-japonia.webp" alt="" loading="lazy" />
          <span>
            <small>{tr("JAPONIA · 1180–1877")}</small>
            <b>{tr("Istoria Japoniei")}</b>
            <span>{tr("De la Genpei la Restaurația Meiji, în planșe și artefacte.")}</span>
            <strong>{tr("Explorează cronologia →")}</strong>
          </span>
        </button>
        <button type="button" className="vn-hub" onClick={onRomania}>
          <img src="/romania-miniaturi/images/hero-romania-miniaturi.webp" alt="" loading="lazy" />
          <span>
            <small>{tr("MINIATURI · DBA / DBM")}</small>
            <b>{tr("Istoria României în miniaturi")}</b>
            <span>{tr("Bătălii reconstituite pe masa de joc la 15 și 28 mm.")}</span>
            <strong>{tr("Explorează cronologia →")}</strong>
          </span>
        </button>
        <button type="button" className="vn-hub" onClick={onVietnam}>
          <img src="/img/vietnam/cover.webp" alt="" loading="lazy" />
          <span>
            <small>HISTORY, BOOKS &amp; MAPS</small>
            <b>Vietnam 1954–1975</b>
            <span>{tr("Atlas interactiv în limba română · Bătălii, operațiuni și mișcări de trupe pe harta Indochinei.")}</span>
            <strong>{tr("Deschide cronologia →")}</strong>
          </span>
        </button>
        {[stations, dioramas].map(card => <button key={card.key} type="button" className="vn-hub" onClick={card.go}>
          <img src={card.imgs[0]} alt="" loading="lazy" />
          <span>
            <small>{card.eyebrow}</small>
            <b>{card.title}</b>
            <span>{card.text}</span>
            <strong>{card.action || tr("Explorează dioramele →")}</strong>
          </span>
        </button>)}
        <button type="button" className="vn-hub" onClick={onIndoeuropeana}>
          <img src="/img/indoeuropeana/cover.webp" alt="" loading="lazy" />
          <span>
            <small>{tr("ATLAS INDO-EUROPEAN")}</small>
            <b>{tr("Rădăcini indo-europene")}</b>
            <span>{tr("Pater, father, Vater, pitṛ́: caută un cuvânt în orice limbă și vezi pe hartă cum a ajuns din stepa pontică până în India și Irlanda.")}</span>
            <strong>{tr("Deschide atlasul →")}</strong>
          </span>
        </button>
        <button type="button" className="vn-hub" onClick={onBucuresti}>
          <img src="/img/bucuresti/ateneul-roman-300.webp" alt="" loading="lazy" />
          <span>
            <small>{tr("ATLAS SPECULATIV")}</small>
            <b>{tr("București post-apocaliptic")}</b>
            <span>{tr("Harta din satelit a orașului și 17 locuri, văzute după sute și mii de ani de sălbăticie.")}</span>
            <strong>{tr("Deschide harta →")}</strong>
          </span>
        </button>
        {/* FUTURE SLOTS */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', letterSpacing: '0.04em', color: 'var(--text-secondary)' }}>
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
                opacity: 0.92
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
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

                <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                  {category}
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.18rem', color: 'var(--text-strong)', marginTop: '0.2rem', marginBottom: '0.55rem' }}>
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
