import React, { useEffect, useMemo, useState } from 'react';
import {
  Compass,
  ListOrdered,
  Layers,
  Users,
  Network,
  Globe,
  Sparkles,
  Download,
  ArrowLeft,
  Tv,
  Sun,
  Moon
} from 'lucide-react';
import { MEDIA_PRODUCTIONS } from './data/erasAndMedia';
import { CHARACTERS, PLANETS } from './data/charactersAndPlanets';
import { ALL_CLONE_WARS_EPISODES } from './data/cloneWarsChronology';
import { ALL_ANDOR_EPISODES, ALL_REBELS_EPISODES } from './data/andorRebelsChronology';
import KinoLoyHub from './components/KinoLoyHub';
import TimelineView from './components/TimelineView';
import CloneWarsGuideView from './components/CloneWarsGuideView';
import RebellionGuideView from './components/RebellionGuideView';
import CharactersView from './components/CharactersView';
import ConnectionsGraphView from './components/ConnectionsGraphView';
import PlanetsView from './components/PlanetsView';
import HolocronModal from './components/HolocronModal';
import BackupModal from './components/BackupModal';
import PrestigeSeriesView, { ALL_PRESTIGE_SHOWS } from './components/PrestigeSeriesView';

const Pushboats = React.lazy(() => import('./components/Pushboats'));
const Trains = React.lazy(() => import('./components/Trains'));
const Romania = React.lazy(() => import('./components/Romania'));
const Japan = React.lazy(() => import('./components/Japan'));
const Battles = React.lazy(() => import('./components/Battles'));
const Maritime = React.lazy(() => import('./components/Maritime'));
const Vietnam = React.lazy(() => import('./components/Vietnam'));
const Bucuresti = React.lazy(() => import('./components/Bucuresti'));
const STORAGE_MEDIA_KEY = 'holocron_watched_media_v1';
const STORAGE_CW_KEY = 'holocron_watched_cw_v1';
const STORAGE_REBELLION_KEY = 'holocron_watched_rebellion_v1';
const STORAGE_TV_KEY = 'kinoloy_watched_tv_v1';
const STORAGE_THEME_KEY = 'kinoloy_theme_v1';

function getSectionFromPath(pathname) {
  if (pathname.startsWith('/star-wars')) return 'star-wars';
  if (/^\/navigatie\/?$/.test(pathname)) return 'sea';
  if (/^\/batalii-navale\/?$/.test(pathname)) return 'battles';
  if (/^\/japonia\/?$/.test(pathname)) return 'japan';
  if (/^\/romania-miniaturi\/?$/.test(pathname)) return 'romania';
  if (/^\/trenuri\/?$/.test(pathname)) return 'trains';
  if (/^\/impingatoare\/?$/.test(pathname)) return 'pushboats';
  if (pathname.startsWith('/vietnam')) return 'vietnam';
  if (pathname.startsWith('/bucuresti')) return 'bucuresti';
  if (pathname.startsWith('/series')) return 'series';
  return 'hub';
}

export default function App() {
  const [siteSection, setSiteSection] = useState(() =>
    getSectionFromPath(window.location.pathname)
  );
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [selectedSeriesId, setSelectedSeriesId] = useState('all');
  const [activeTab, setActiveTab] = useState('timeline');
  const [rebellionSubTab, setRebellionSubTab] = useState('interleaved');
  const [modalState, setModalState] = useState(null);
  const [isBackupOpen, setIsBackupOpen] = useState(() => window.location.pathname === '/backup');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const navigateSection = (targetSection, showId = 'all') => {
    const targetPath =
      targetSection === 'star-wars'
        ? '/star-wars'
        : targetSection === 'pushboats' ? '/impingatoare'
        : targetSection === 'trains' ? '/trenuri'
        : targetSection === 'romania' ? '/romania-miniaturi'
        : targetSection === 'japan' ? '/japonia'
        : targetSection === 'battles' ? '/batalii-navale'
        : targetSection === 'sea' ? '/navigatie'
        : targetSection === 'vietnam' ? '/vietnam'
        : targetSection === 'bucuresti' ? '/bucuresti'
        : targetSection === 'series'
        ? '/series'
        : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    if (targetSection === 'series') {
      setSelectedSeriesId(showId);
    }
    setSiteSection(targetSection);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => {
      setSiteSection(getSectionFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = siteSection === 'pushboats' ? 'Istoria împingătoarelor fluviale · Kino Loy' : siteSection === 'trains' ? 'Istoria trenurilor · Kino Loy' : siteSection === 'romania' ? 'Istoria României în miniaturi (DBA / DBM) · Kino Loy' : siteSection === 'battles' ? 'Mari Bătălii Navale · Kino Loy' : siteSection === 'japan' ? 'Istoria Japoniei: De la Genpei la Restaurația Meiji (1180–1877) · Kino Loy' : siteSection === 'sea' ? 'Istoria navigației · Kino Loy' : siteSection === 'vietnam' ? 'Vietnam 1954–1975 · Kino Loy' : siteSection === 'bucuresti' ? 'București post-apocaliptic · Kino Loy' : 'Kino Loy';
  }, [siteSection]);

  const [watchedMedia, setWatchedMedia] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MEDIA_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [watchedCw, setWatchedCw] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CW_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [watchedRebellion, setWatchedRebellion] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REBELLION_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [watchedTv, setWatchedTv] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TV_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MEDIA_KEY, JSON.stringify(watchedMedia));
    } catch {
      // ignore
    }
  }, [watchedMedia]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CW_KEY, JSON.stringify(watchedCw));
    } catch {
      // ignore
    }
  }, [watchedCw]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REBELLION_KEY, JSON.stringify(watchedRebellion));
    } catch {
      // ignore
    }
  }, [watchedRebellion]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TV_KEY, JSON.stringify(watchedTv));
    } catch {
      // ignore
    }
  }, [watchedTv]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setModalState(null);
        setIsBackupOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const charactersMap = useMemo(() => {
    const m = {};
    CHARACTERS.forEach((c) => {
      m[c.id] = c;
    });
    return m;
  }, []);

  const planetsMap = useMemo(() => {
    const m = {};
    PLANETS.forEach((p) => {
      m[p.id] = p;
    });
    return m;
  }, []);

  const toggleWatchedMedia = (id) => {
    setWatchedMedia((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleWatchedCw = (code) => {
    setWatchedCw((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const markCwArcWatched = (codes, shouldWatch) => {
    setWatchedCw((prev) => {
      const next = { ...prev };
      codes.forEach((c) => {
        next[c] = shouldWatch;
      });
      return next;
    });
  };

  const toggleWatchedRebellion = (code) => {
    setWatchedRebellion((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const markRebellionArcWatched = (codes, shouldWatch) => {
    setWatchedRebellion((prev) => {
      const next = { ...prev };
      codes.forEach((c) => {
        next[c] = shouldWatch;
      });
      return next;
    });
  };

  const toggleWatchedTv = (fullId) => {
    setWatchedTv((prev) => ({ ...prev, [fullId]: !prev[fullId] }));
  };

  const markTvSeasonWatched = (fullIds, shouldWatch) => {
    setWatchedTv((prev) => {
      const next = { ...prev };
      fullIds.forEach((id) => {
        next[id] = shouldWatch;
      });
      return next;
    });
  };

  const mediaWatchedCount = useMemo(
    () => MEDIA_PRODUCTIONS.filter((m) => watchedMedia[m.id]).length,
    [watchedMedia]
  );

  const cwWatchedCount = useMemo(
    () => ALL_CLONE_WARS_EPISODES.filter((ep) => watchedCw[ep.code]).length,
    [watchedCw]
  );

  const andorWatchedCount = useMemo(
    () => ALL_ANDOR_EPISODES.filter((ep) => watchedRebellion[ep.code]).length,
    [watchedRebellion]
  );

  const rebelsWatchedCount = useMemo(
    () => ALL_REBELS_EPISODES.filter((ep) => watchedRebellion[ep.code]).length,
    [watchedRebellion]
  );

  const allTvEpisodeIds = useMemo(
    () =>
      ALL_PRESTIGE_SHOWS.flatMap((show) =>
        show.seasons.flatMap((s) => s.episodes.map((e) => `${show.id}:${e.code}`))
      ),
    []
  );

  const tvWatchedCount = useMemo(
    () => allTvEpisodeIds.filter((id) => watchedTv[id]).length,
    [allTvEpisodeIds, watchedTv]
  );

  const starWarsTotal =
    MEDIA_PRODUCTIONS.length +
    ALL_CLONE_WARS_EPISODES.length +
    ALL_ANDOR_EPISODES.length +
    ALL_REBELS_EPISODES.length;
  const starWarsWatched =
    mediaWatchedCount + cwWatchedCount + andorWatchedCount + rebelsWatchedCount;
  const starWarsPct = Math.round((starWarsWatched / Math.max(1, starWarsTotal)) * 100);
  const seriesPct = Math.round((tvWatchedCount / Math.max(1, allTvEpisodeIds.length)) * 100);

  const backupModalElement = (
    <BackupModal
      isOpen={isBackupOpen}
      onClose={() => setIsBackupOpen(false)}
      watchedMedia={watchedMedia}
      watchedCw={watchedCw}
      watchedRebellion={watchedRebellion}
      watchedTv={watchedTv}
      onImportData={({ watchedMedia: wm, watchedCw: wcw, watchedRebellion: wr, watchedTv: wtv }) => {
        setWatchedMedia(wm);
        setWatchedCw(wcw);
        setWatchedRebellion(wr);
        setWatchedTv(wtv);
      }}
      onResetAll={() => {
        setWatchedMedia({});
        setWatchedCw({});
        setWatchedRebellion({});
        setWatchedTv({});
      }}
      stats={{
        mediaWatched: mediaWatchedCount,
        mediaTotal: MEDIA_PRODUCTIONS.length,
        cwWatched: cwWatchedCount,
        cwTotal: ALL_CLONE_WARS_EPISODES.length,
        rebellionWatched: andorWatchedCount + rebelsWatchedCount,
        rebellionTotal: ALL_ANDOR_EPISODES.length + ALL_REBELS_EPISODES.length,
        tvWatched: tvWatchedCount,
        tvTotal: allTvEpisodeIds.length
      }}
    />
  );

  const themeToggleElement = (
    <button
      type="button"
      className="theme-toggle-btn"
      onClick={toggleTheme}
      title={theme === 'dark' ? 'Switch to Warm Editorial Light Mode' : 'Switch to Dark Mode'}
    >
      {theme === 'dark' ? <Sun size={15} color="#fbbf24" /> : <Moon size={15} color="#0284c7" />}
      <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  );

  if (siteSection === 'hub') {
    return (
      <>
        <KinoLoyHub
          onPushboats={() => navigateSection('pushboats')}
          onTrains={() => navigateSection('trains')}
          onRomania={() => navigateSection('romania')}
          onJapan={() => navigateSection('japan')}
          onBattles={() => navigateSection('battles')}
          onSea={() => navigateSection('sea')}
          onVietnam={() => navigateSection('vietnam')}
          onBucuresti={() => navigateSection('bucuresti')}
          onOpenStarWars={() => navigateSection('star-wars')}
          onOpenProduction={(data) => {
            navigateSection('star-wars');
            setModalState({ kind: 'media', data });
          }}
          onOpenSeries={(showId) => navigateSection('series', showId)}
          onOpenBackup={() => setIsBackupOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
          starWarsPct={starWarsPct}
          seriesPct={seriesPct}
        />
        {backupModalElement}
      </>
    );
  }

  if (siteSection === 'pushboats' || siteSection === 'trains' || siteSection === 'romania' || siteSection === 'battles' || siteSection === 'sea' || siteSection === 'japan') {
    const HistoryPage = siteSection === 'pushboats' ? Pushboats : siteSection === 'trains' ? Trains : siteSection === 'romania' ? Romania : siteSection === 'japan' ? Japan : siteSection === 'battles' ? Battles : Maritime;
    return <React.Suspense fallback={<p>Se încarcă cronologia…</p>}>
      <HistoryPage back={() => navigateSection('hub')} />
    </React.Suspense>;
  }

  if (siteSection === 'vietnam') {
    return <React.Suspense fallback={<p>Se încarcă atlasul…</p>}>
      <Vietnam back={() => navigateSection('hub')} theme={theme} onTheme={toggleTheme} />
    </React.Suspense>;
  }

  if (siteSection === 'bucuresti') {
    return <React.Suspense fallback={<p>Se încarcă harta…</p>}>
      <Bucuresti back={() => navigateSection('hub')} />
    </React.Suspense>;
  }

  if (siteSection === 'series') {
    return (
      <div className="app-shell">
        <header className="top-nav">
          <div className="top-nav-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <button
                type="button"
                className="filter-chip"
                style={{
                  borderColor: 'color-mix(in srgb, var(--rebel-orange) 45%, transparent)',
                  color: 'var(--rebel-orange-text)',
                  padding: '0.42rem 0.72rem'
                }}
                onClick={() => navigateSection('hub')}
              >
                <ArrowLeft size={14} /> Kino Loy
              </button>

              <div className="brand" onClick={() => setSelectedSeriesId('all')}>
                <div
                  className="brand-holocron"
                  style={{
                    borderColor: 'var(--rebel-orange)',
                    color: 'var(--rebel-orange)'
                  }}
                >
                  <Tv size={19} />
                </div>
                <div>
                  <div className="brand-title warm">Kino Loy</div>
                  <div className="brand-subtitle">Television Companion Guides</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="nav-tab"
                onClick={() => navigateSection('star-wars')}
              >
                <Sparkles size={15} /> Star Wars Canon
              </button>
              {themeToggleElement}
              <button
                type="button"
                className="nav-stats-pill"
                style={{ cursor: 'pointer' }}
                onClick={() => setIsBackupOpen(true)}
              >
                <Download size={14} color="var(--holo-cyan)" />
                <span>Backup • {seriesPct}%</span>
                <div className="progress-mini-bar">
                  <div className="progress-mini-fill" style={{ width: `${seriesPct}%` }} />
                </div>
              </button>
            </div>
          </div>
        </header>

        <main className="main-container">
          <PrestigeSeriesView
            key={selectedSeriesId}
            initialShowId={selectedSeriesId}
            watchedTv={watchedTv}
            toggleWatchedTv={toggleWatchedTv}
            markSeasonWatched={markTvSeasonWatched}
          />
        </main>

        {backupModalElement}
      </div>
    );
  }

  const goToRebellion = (sub = 'interleaved') => {
    setRebellionSubTab(sub);
    setActiveTab('rebellion');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'timeline', label: 'Chronological Axis', Icon: Compass },
    { id: 'clone-wars', label: 'Clone Wars (134)', Icon: ListOrdered },
    { id: 'rebellion', label: 'Andor & Rebels (5–0 BBY)', Icon: Layers },
    { id: 'characters', label: 'Characters', Icon: Users },
    { id: 'connections', label: 'Connections', Icon: Network },
    { id: 'planets', label: 'Planets', Icon: Globe }
  ];

  return (
    <div className="app-shell">
      {/* Top Navigation */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <button
              type="button"
              className="filter-chip"
              style={{
                borderColor: 'color-mix(in srgb, var(--rebel-orange) 45%, transparent)',
                color: 'var(--rebel-orange-text)',
                padding: '0.42rem 0.72rem'
              }}
              onClick={() => navigateSection('hub')}
              title="Back to Kino Loy"
            >
              <ArrowLeft size={14} /> Kino Loy
            </button>

            <div className="brand" onClick={() => setActiveTab('timeline')}>
              <div className="brand-holocron">
                <Sparkles size={20} />
              </div>
              <div>
                <div className="brand-title">Kino Loy</div>
                <div className="brand-subtitle">Star Wars Canon Holocron</div>
              </div>
            </div>
          </div>

          <nav className="nav-tabs">
            {navItems.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                className={`nav-tab ${activeTab === id ? 'active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {themeToggleElement}
            <button
              type="button"
              className="nav-stats-pill"
              style={{ cursor: 'pointer' }}
              onClick={() => setIsBackupOpen(true)}
              title="Click to Export / Import JSON Backup"
            >
              <Download size={14} color="var(--holo-cyan)" />
              <span>Backup • {starWarsPct}%</span>
              <div className="progress-mini-bar">
                <div className="progress-mini-fill" style={{ width: `${starWarsPct}%` }} />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-container">
        {/* Hero Overview */}
        <section className="hero-banner">
          <div className="hero-grid">
            <div>
              <div className="hero-eyebrow">
                <Sparkles size={14} /> JEDI ARCHIVES & IMPERIAL DATABANK • CANON TIMELINE
              </div>
              <h1 className="hero-title">
                Star Wars Canon Visual Chronology
              </h1>
              <p className="hero-desc">
                Explore the exact placement of every film, live-action series, and animated show along the <strong>BBY → ABY</strong> axis, follow the official 134-entry chronological viewing order for <em>The Clone Wars</em> and the interleaved 5–0 BBY <em>Andor + Rebels → Rogue One</em> guide, and map character lineages across the galaxy.
              </p>
            </div>

            <div className="hero-kpis">
              <div className="kpi-card" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('timeline')}>
                <div className="kpi-value">
                  {mediaWatchedCount} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ {MEDIA_PRODUCTIONS.length}</span>
                </div>
                <div className="kpi-label">Canon Productions Watched</div>
              </div>
              <div className="kpi-card" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('clone-wars')}>
                <div className="kpi-value" style={{ color: 'var(--holo-cyan-text)' }}>
                  {cwWatchedCount} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ {ALL_CLONE_WARS_EPISODES.length}</span>
                </div>
                <div className="kpi-label">Clone Wars (Chronological)</div>
              </div>
              <div className="kpi-card" style={{ cursor: 'pointer' }} onClick={() => goToRebellion('interleaved')}>
                <div className="kpi-value" style={{ color: 'var(--rebel-orange-text)' }}>
                  {andorWatchedCount + rebelsWatchedCount} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ {ALL_ANDOR_EPISODES.length + ALL_REBELS_EPISODES.length}</span>
                </div>
                <div className="kpi-label">Andor & Rebels Episodes</div>
              </div>
              <div className="kpi-card" style={{ cursor: 'pointer' }} onClick={() => navigateSection('series', 'all')}>
                <div className="kpi-value" style={{ color: 'var(--saber-green-text)' }}>TV</div>
                <div className="kpi-label">Switch to Series Guides →</div>
              </div>
            </div>
          </div>
        </section>

        {/* Active View */}
        {activeTab === 'timeline' && (
          <TimelineView
            watchedMedia={watchedMedia}
            toggleWatchedMedia={toggleWatchedMedia}
            cwWatchedCount={cwWatchedCount}
            cwTotalCount={ALL_CLONE_WARS_EPISODES.length}
            andorWatchedCount={andorWatchedCount}
            andorTotalCount={ALL_ANDOR_EPISODES.length}
            rebelsWatchedCount={rebelsWatchedCount}
            rebelsTotalCount={ALL_REBELS_EPISODES.length}
            onSelectMedia={(m) => setModalState({ kind: 'media', data: m })}
            onSelectCharacter={(c) => setModalState({ kind: 'character', data: c })}
            onSelectPlanet={(p) => setModalState({ kind: 'planet', data: p })}
            onGoToCloneWars={() => {
              setActiveTab('clone-wars');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToRebellion={goToRebellion}
            charactersMap={charactersMap}
            planetsMap={planetsMap}
          />
        )}

        {activeTab === 'clone-wars' && (
          <CloneWarsGuideView
            watchedCw={watchedCw}
            toggleWatchedCw={toggleWatchedCw}
            markArcWatched={markCwArcWatched}
          />
        )}

        {activeTab === 'rebellion' && (
          <RebellionGuideView
            key={rebellionSubTab}
            watchedEpisodes={watchedRebellion}
            toggleWatchedEpisode={toggleWatchedRebellion}
            markArcWatched={markRebellionArcWatched}
            initialSubTab={rebellionSubTab}
          />
        )}

        {activeTab === 'characters' && (
          <CharactersView
            onSelectCharacter={(c) => setModalState({ kind: 'character', data: c })}
            onSelectMedia={(m) => setModalState({ kind: 'media', data: m })}
          />
        )}

        {activeTab === 'connections' && (
          <ConnectionsGraphView
            onSelectCharacter={(c) => setModalState({ kind: 'character', data: c })}
          />
        )}

        {activeTab === 'planets' && (
          <PlanetsView
            onSelectPlanet={(p) => setModalState({ kind: 'planet', data: p })}
            onSelectMedia={(m) => setModalState({ kind: 'media', data: m })}
          />
        )}
      </main>

      {/* Unified Holocron Detail Modal */}
      <HolocronModal
        modalState={modalState}
        onClose={() => setModalState(null)}
        watchedMedia={watchedMedia}
        toggleWatchedMedia={toggleWatchedMedia}
        charactersMap={charactersMap}
        planetsMap={planetsMap}
        onSelectMedia={(m) => setModalState({ kind: 'media', data: m })}
        onSelectCharacter={(c) => setModalState({ kind: 'character', data: c })}
        onSelectPlanet={(p) => setModalState({ kind: 'planet', data: p })}
        onGoToCloneWars={() => {
          setActiveTab('clone-wars');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onGoToRebellion={goToRebellion}
      />

      {backupModalElement}
    </div>
  );
}
