import React, { useMemo, useState } from 'react';
import {
  Search,
  Users,
  Tv,
  CheckCircle2,
  Circle,
  CheckCheck,
  ChevronDown,
  ChevronUp,
  Play
} from 'lucide-react';
import { MAD_MEN_DATA, SOPRANOS_DATA } from '../data/showsMadMenSopranos';
import { THE_WIRE_DATA, SEVERANCE_DATA, ANDOR_TV_DATA } from '../data/showsWireSeveranceAndor';
import { COLUMBO_DATA } from '../data/showsColumbo';
import { TWILIGHT_ZONE_DATA } from '../data/showsTwilightZone';
import { MOONLIGHTING_DATA, MINDHUNTER_DATA } from '../data/showsMoonlightingMindhunter';
import { BAND_OF_BROTHERS_DATA, TWIN_PEAKS_DATA } from '../data/showsBandOfBrothersTwinPeaks';
import { STAR_TREK_TNG_DATA } from '../data/showsStarTrekTng';
import { SEINFELD_DATA } from '../data/showsSeinfeld';
import { THE_OFFICE_US_DATA } from '../data/showsTheOfficeUs';
import { IMDB_EPISODE_RATINGS } from '../data/imdbRatings';
import ImdbBadge from './ImdbBadge';
import { CLONE_WARS_TV_DATA, REBELS_TV_DATA, MANDALORIAN_DATA } from '../data/showsStarWarsTv';
import { TRUE_DETECTIVE_DATA } from '../data/showsTrueDetective';

import { MASH_DATA, QUANTUM_LEAP_DATA, VEEP_DATA } from '../data/showsMashQuantumLeapVeep';

export const ALL_PRESTIGE_SHOWS = [
  MAD_MEN_DATA,
  SOPRANOS_DATA,
  THE_WIRE_DATA,
  SEVERANCE_DATA,
  TRUE_DETECTIVE_DATA,
  ANDOR_TV_DATA,
  CLONE_WARS_TV_DATA,
  REBELS_TV_DATA,
  MANDALORIAN_DATA,
  STAR_TREK_TNG_DATA,
  SEINFELD_DATA,
  THE_OFFICE_US_DATA,
  TWIN_PEAKS_DATA,
  MINDHUNTER_DATA,
  BAND_OF_BROTHERS_DATA,
  MOONLIGHTING_DATA,
  COLUMBO_DATA,
  TWILIGHT_ZONE_DATA,
  MASH_DATA,
  QUANTUM_LEAP_DATA,
  VEEP_DATA
];

function SeriesPosterVector({ show }) {
  const gradId = `tv-grad-${show.id}`;
  return (
    <div
      style={{
        width: '150px',
        height: '205px',
        borderRadius: '12px',
        overflow: 'hidden',
        border: `1px solid color-mix(in srgb, ${show.accent} 48%, transparent)`,
        flexShrink: 0,
        boxShadow: '0 10px 24px rgba(0,0,0,0.28)'
      }}
    >
      <svg viewBox="0 0 220 300" style={{ width: '100%', height: '100%', display: 'block' }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#090e1c" />
            <stop offset="60%" stopColor="#131c31" />
            <stop offset="100%" stopColor="#05070d" />
          </linearGradient>
        </defs>
        <rect width="220" height="300" fill={`url(#${gradId})`} />
        <rect
          x="10"
          y="10"
          width="200"
          height="280"
          rx="8"
          fill="none"
          stroke={show.accent}
          strokeOpacity="0.32"
        />

        {show.id === 'mash' && (
          <g>
            <circle cx="142" cy="85" r="44" fill="#e7c585" />
            <path d="M12 160L56 98L94 141L126 112L208 171V211H12Z" fill="#425332" />
            <path d="M12 183L71 146L107 176L174 129L208 158V215H12Z" fill="#283622" />
            <path d="M36 211V160L90 126L144 160V211Z" fill={show.accent} />
            <path d="M90 126L155 133L187 162V211H144V160Z" fill="#718340" />
            <circle cx="90" cy="173" r="25" fill="#fffae5" />
            <path d="M90 156V190M73 173H107" stroke="#b33437" strokeWidth="10" />
            <text x="144" y="194" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">4077</text>
          </g>
        )}
        {show.id === 'quantum-leap' && (
          <g fill="none" strokeWidth="2">
            {Array.from({ length: 10 }, (_, n) => (
              <ellipse key={n} cx="110" cy="123" rx={17 + n * 8} ry={10 + n * 5}
                transform={`rotate(${n * 17} 110 123)`} stroke={n % 2 ? show.accent : show.secondaryAccent}
                opacity={1 - n * 0.06} />
            ))}
            <path d="M21 123H76L91 109L99 154L115 74L124 137L135 123H199" stroke="white" strokeWidth="3" />
          </g>
        )}
        {show.id === 'veep' && (
          <g>
            <circle cx="110" cy="112" r="78" fill="#20375e" stroke={show.secondaryAccent} />
            {[58,84,110,136,162].map((x,i) => <text key={x} x={x} y={58+4*(i-2)**2} fill="white" textAnchor="middle">★</text>)}
            <path d="M51 90L109 180L169 90" fill="none" stroke={show.accent} strokeWidth="17" />
            <path d="M89 175V133Q89 121 72 119M131 175V133Q131 121 148 119" stroke="white" strokeWidth="3" fill="none" />
            <path d="M50 161H170L160 215H60Z" fill="#102039" stroke="#94a3b8" />
            <text x="110" y="194" textAnchor="middle" fontWeight="800" fontSize="19" fill="white" letterSpacing="3">VEEP</text>
          </g>
        )}

        {show.id === 'mad-men' && (
          <g>
            <line x1="48" y1="25" x2="48" y2="205" stroke="rgba(245,158,11,0.22)" strokeWidth="1" />
            <line x1="84" y1="25" x2="84" y2="205" stroke="rgba(245,158,11,0.22)" strokeWidth="1" />
            <line x1="120" y1="25" x2="120" y2="205" stroke="rgba(245,158,11,0.22)" strokeWidth="1" />
            <line x1="156" y1="25" x2="156" y2="205" stroke="rgba(245,158,11,0.22)" strokeWidth="1" />
            <circle cx="110" cy="92" r="24" fill={show.accent} opacity="0.85" />
            <path d="M85 150 L135 150 L122 188 L98 188 Z" fill="#ef4444" opacity="0.82" />
          </g>
        )}

        {show.id === 'the-sopranos' && (
          <g>
            <circle cx="110" cy="112" r="46" fill="none" stroke="#ef4444" strokeWidth="2.2" />
            <line x1="56" y1="112" x2="164" y2="112" stroke="#f59e0b" strokeOpacity="0.45" />
            <rect x="103" y="68" width="14" height="86" rx="3" fill="#ef4444" opacity="0.85" />
            <circle cx="110" cy="60" r="6" fill="#f59e0b" />
          </g>
        )}

        {show.id === 'the-wire' && (
          <g>
            <circle cx="110" cy="115" r="48" fill="none" stroke="#38bdf8" strokeDasharray="5 4" strokeWidth="1.6" />
            <polyline
              points="32,115 62,115 74,84 88,148 104,68 118,154 132,94 146,128 158,115 188,115"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          </g>
        )}

        {show.id === 'severance' && (
          <g>
            <rect x="52" y="54" width="116" height="122" fill="none" stroke="#10b981" strokeWidth="1.8" />
            <rect x="76" y="76" width="68" height="78" fill="none" stroke="#38bdf8" strokeWidth="1.4" />
            <line x1="110" y1="42" x2="110" y2="188" stroke="#10b981" strokeWidth="2.2" strokeDasharray="4 3" />
            <circle cx="110" cy="115" r="10" fill="#10b981" />
          </g>
        )}

        {show.id === 'andor' && (
          <g>
            <ellipse cx="110" cy="115" rx="64" ry="34" fill="none" stroke="#38bdf8" strokeDasharray="5 3" strokeWidth="1.5" />
            <circle cx="110" cy="115" r="32" fill="none" stroke="#f97316" strokeWidth="2.2" />
            <path
              d="M110 74 C103 102, 85 112, 80 138 C92 124, 103 124, 110 150 C117 124, 128 124, 140 138 C135 112, 117 102, 110 74 Z"
              fill="#f97316"
            />
          </g>
        )}

        {show.id === 'clone-wars-tv' && (
          <g>
            <polygon points="110,52 160,82 160,142 110,172 60,142 60,82" fill="none" stroke="#38bdf8" strokeWidth="2" />
            <line x1="72" y1="160" x2="148" y2="64" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
            <line x1="72" y1="64" x2="148" y2="160" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
            <circle cx="110" cy="112" r="9" fill="#f59e0b" />
          </g>
        )}

        {show.id === 'rebels-tv' && (
          <g>
            <circle cx="110" cy="112" r="50" fill="none" stroke="#c084fc" strokeWidth="1.6" strokeDasharray="4 4" />
            <path d="M110 62 C96 92, 76 100, 70 132 C84 118, 98 120, 110 150 C122 120, 136 118, 150 132 C144 100, 124 92, 110 62 Z" fill="#c084fc" opacity="0.85" />
            <circle cx="150" cy="72" r="5" fill="#f97316" />
          </g>
        )}

        {show.id === 'the-mandalorian' && (
          <g>
            <path d="M74 70 Q110 40 146 70 L146 138 Q110 170 74 138 Z" fill="none" stroke="#94a3b8" strokeWidth="2.4" />
            <path d="M84 92 L136 92 L136 102 L116 102 L116 140 L104 140 L104 102 L84 102 Z" fill="#94a3b8" opacity="0.85" />
            <circle cx="110" cy="176" r="8" fill="#10b981" />
          </g>
        )}

        {show.id === 'true-detective' && (
          <g>
            <line x1="110" y1="180" x2="110" y2="70" stroke="#d97706" strokeWidth="2.4" />
            <path d="M110 70 L84 48 M110 70 L136 48 M96 59 L90 40 M124 59 L130 40" stroke="#d97706" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="110" cy="122" r="34" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 4" />
          </g>
        )}

        {show.id === 'columbo' && (
          <g>
            {/* Magnifying Glass & Cigar Smoke */}
            <circle cx="102" cy="106" r="36" fill="rgba(217,119,6,0.12)" stroke="#f59e0b" strokeWidth="3" />
            <line x1="128" y1="132" x2="162" y2="166" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
            <path d="M72 162 Q92 146 112 158 T146 144" fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="3 3" />
            <rect x="64" y="172" width="38" height="6" rx="2" fill="#b45309" />
            <circle cx="104" cy="175" r="3" fill="#ef4444" />
          </g>
        )}

        {show.id === 'twilight-zone' && (
          <g>
            {/* Fifth Dimension Hypnotic Spiral & Floating Door */}
            <circle cx="110" cy="112" r="56" fill="none" stroke="#8b5cf6" strokeWidth="1.6" strokeDasharray="8 4" />
            <circle cx="110" cy="112" r="38" fill="none" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="6 4" />
            <circle cx="110" cy="112" r="22" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
            <rect x="98" y="88" width="24" height="46" fill="#05070d" stroke="#ffffff" strokeWidth="1.8" />
            <circle cx="117" cy="112" r="2" fill="#fbbf24" />
          </g>
        )}

        {show.id === 'moonlighting' && (
          <g>
            {/* Blue Moon Crescent & Venetian Blinds Neon */}
            <line x1="36" y1="68" x2="184" y2="68" stroke="rgba(236,72,153,0.28)" strokeWidth="2" />
            <line x1="36" y1="90" x2="184" y2="90" stroke="rgba(236,72,153,0.28)" strokeWidth="2" />
            <line x1="36" y1="112" x2="184" y2="112" stroke="rgba(236,72,153,0.28)" strokeWidth="2" />
            <line x1="36" y1="134" x2="184" y2="134" stroke="rgba(236,72,153,0.28)" strokeWidth="2" />
            <line x1="36" y1="156" x2="184" y2="156" stroke="rgba(236,72,153,0.28)" strokeWidth="2" />
            <path
              d="M128 66 A 44 44 0 1 0 156 144 A 34 34 0 1 1 128 66 Z"
              fill="#38bdf8"
              stroke="#ec4899"
              strokeWidth="1.6"
            />
          </g>
        )}

        {show.id === 'mindhunter' && (
          <g>
            {/* FBI Reel-to-Reel Tape Recorder */}
            <rect x="38" y="68" width="144" height="92" rx="8" fill="rgba(15,23,42,0.8)" stroke="#64748b" strokeWidth="1.8" />
            <circle cx="78" cy="108" r="24" fill="none" stroke="#94a3b8" strokeWidth="2.2" />
            <circle cx="78" cy="108" r="7" fill="#ef4444" />
            <circle cx="142" cy="108" r="24" fill="none" stroke="#94a3b8" strokeWidth="2.2" />
            <circle cx="142" cy="108" r="7" fill="#ef4444" />
            <line x1="78" y1="132" x2="142" y2="132" stroke="#e2e8f0" strokeWidth="1.6" />
          </g>
        )}

        {show.id === 'band-of-brothers' && (
          <g>
            {/* 101st Parachute Canopy & Ridge Silhouette */}
            <path d="M62 104 A 48 42 0 0 1 158 104 Z" fill="rgba(132,204,22,0.18)" stroke="#84cc16" strokeWidth="2.2" />
            <line x1="64" y1="104" x2="110" y2="148" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="156" y1="104" x2="110" y2="148" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="110" y1="104" x2="110" y2="148" stroke="#94a3b8" strokeWidth="1.2" />
            <circle cx="110" cy="152" r="4" fill="#e2e8f0" />
            <path d="M12 186 L68 168 L114 178 L164 162 L208 184 L208 205 L12 205 Z" fill="#1e293b" />
          </g>
        )}

        {show.id === 'twin-peaks' && (
          <g>
            {/* Twin Peaks Mountains + Red Room Curtains & Chevron Floor */}
            <rect x="20" y="34" width="24" height="122" fill="rgba(225,29,72,0.45)" />
            <rect x="176" y="34" width="24" height="122" fill="rgba(225,29,72,0.45)" />
            <polyline points="44,142 84,82 110,118 138,78 176,142" fill="none" stroke="#10b981" strokeWidth="2.6" />
            <polyline points="24,166 52,152 80,166 110,152 140,166 168,152 196,166" fill="none" stroke="#ffffff" strokeWidth="2.2" />
            <polyline points="24,184 52,170 80,184 110,170 140,184 168,170 196,184" fill="none" stroke="#e11d48" strokeWidth="2.2" />
          </g>
        )}

        {show.id === 'star-trek-tng' && (
          <g>
            {/* Starfleet TNG Combadge Oval & Delta */}
            <ellipse cx="110" cy="122" rx="50" ry="30" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" strokeWidth="2.4" />
            <path
              d="M110 56 L142 158 L110 134 L78 158 Z"
              fill="rgba(56,189,248,0.22)"
              stroke="#38bdf8"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          </g>
        )}

        {show.id === 'seinfeld' && (
          <g>
            {/* Classic Yellow Spotlight Oval & Stand-up Mic */}
            <ellipse cx="110" cy="112" rx="68" ry="36" fill="#eab308" opacity="0.88" transform="rotate(-8 110 112)" />
            <circle cx="110" cy="96" r="11" fill="#dc2626" stroke="#ffffff" strokeWidth="1.6" />
            <line x1="110" y1="107" x2="110" y2="168" stroke="#f8fafc" strokeWidth="3.2" />
            <line x1="88" y1="168" x2="132" y2="168" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {show.id === 'the-office-us' && (
          <g>
            {/* World's Best Boss Mug & Stapler in Jell-O */}
            <rect x="64" y="76" width="76" height="84" rx="8" fill="rgba(248,250,252,0.92)" stroke="#0ea5e9" strokeWidth="2.4" />
            <path d="M140 92 C164 92, 164 140, 140 140" fill="none" stroke="#0ea5e9" strokeWidth="5" />
            <rect x="76" y="102" width="52" height="28" rx="4" fill="#0ea5e9" opacity="0.22" />
            <circle cx="102" cy="116" r="7" fill="#f59e0b" />
          </g>
        )}

        <rect x="0" y="205" width="220" height="95" fill="rgba(5, 7, 15, 0.88)" />
        <line x1="16" y1="206" x2="204" y2="206" stroke={show.accent} strokeOpacity="0.55" />
        <text
          x="110"
          y="228"
          textAnchor="middle"
          fill={show.accent}
          fontSize="9"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="0.5"
        >
          {show.network.toUpperCase()} • {show.years}
        </text>
        <text
          x="110"
          y="256"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="16"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          {show.title}
        </text>
        <text
          x="110"
          y="276"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="10"
          fontFamily="Inter, sans-serif"
        >
          {show.seasonsCount} Seasons • {show.episodesCount} Episodes
        </text>
      </svg>
    </div>
  );
}

function SingleSeriesCard({ show, watchedTv, toggleWatchedTv, markSeasonWatched, isSingleShow }) {
  const [selectedSeason, setSelectedSeason] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [epSearch, setEpSearch] = useState('');
  const [showAllCharacters, setShowAllCharacters] = useState(true);
  const [collapsedSeasons, setCollapsedSeasons] = useState(() => {
    const initial = {};
    show.seasons.forEach((s, idx) => {
      if (!isSingleShow || idx > 0) {
        initial[s.season] = true;
      }
    });
    return initial;
  });

  const allEpisodes = useMemo(
    () =>
      show.seasons.flatMap((s) =>
        s.episodes.map((e) => ({
          ...e,
          fullId: `${show.id}:${e.code}`,
          seasonNum: s.season,
          seasonTitle: s.title
        }))
      ),
    [show]
  );

  const watchedCount = useMemo(
    () => allEpisodes.filter((e) => watchedTv[e.fullId]).length,
    [allEpisodes, watchedTv]
  );
  const pct = Math.round((watchedCount / Math.max(1, allEpisodes.length)) * 100);

  const nextUp = useMemo(
    () => allEpisodes.find((e) => !watchedTv[e.fullId]) || null,
    [allEpisodes, watchedTv]
  );

  const getInitials = (name) =>
    name
      .replace(/\(.*\)/, '')
      .replace(/".*"/, '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

  const toggleSeasonCollapse = (sNum) => {
    setCollapsedSeasons((prev) => ({ ...prev, [sNum]: !prev[sNum] }));
  };

  return (
    <section
      className="controls-panel"
      style={{
        padding: '1.6rem',
        marginBottom: '2.2rem',
        borderColor: `color-mix(in srgb, ${show.accent} 42%, var(--border-subtle))`
      }}
    >
      {/* 1. SERIES HEADER */}
      <div style={{ display: 'flex', gap: '1.4rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <SeriesPosterVector show={show} />

        <div style={{ flex: 1, minWidth: '260px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.45rem' }}>
                <span
                  className="year-badge"
                  style={{
                    borderColor: `color-mix(in srgb, ${show.accent} 55%, transparent)`,
                    color: 'var(--text-strong)',
                    background: `color-mix(in srgb, ${show.accent} 16%, transparent)`
                  }}
                >
                  <Tv size={13} /> {show.network} • {show.years}
                </span>
                <span className="mini-entity-pill">
                  {show.seasonsCount} Seasons • {allEpisodes.length} Episodes
                </span>
                <span className="mini-entity-pill">Created by {show.creator}</span>
              </div>

              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>
                {show.title}
              </h2>
              <div style={{ fontSize: '0.92rem', color: show.accent, fontWeight: 600, marginTop: '0.15rem' }}>
                {show.tagline}
              </div>
            </div>

            {/* Watch Progress Box */}
            <div
              style={{
                minWidth: '220px',
                background: 'var(--bg-inset)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '12px',
                padding: '0.8rem 1rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.35rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Watched Progress</span>
                <strong style={{ color: 'var(--text-strong)', fontFamily: 'var(--font-display)' }}>
                  {watchedCount}/{allEpisodes.length} ({pct}%)
                </strong>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'color-mix(in srgb, var(--text-muted) 22%, transparent)', borderRadius: '999px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    background: `linear-gradient(90deg, ${show.accent}, var(--saber-green))`
                  }}
                />
              </div>
              {nextUp && (
                <div style={{ marginTop: '0.55rem', fontSize: '0.76rem', color: 'var(--text-body-bright)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                  <span>
                    <Play size={10} color={show.accent} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                    Next: <strong>{nextUp.code}</strong>
                  </span>
                  <button
                    type="button"
                    className="mini-entity-pill"
                    style={{ cursor: 'pointer', borderColor: 'var(--saber-green)', color: 'var(--saber-green-text)' }}
                    onClick={() => toggleWatchedTv(nextUp.fullId)}
                  >
                    Mark Watched
                  </button>
                </div>
              )}
            </div>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', marginTop: '0.75rem', maxWidth: '95ch' }}>
            {show.overview}
          </p>
          {show.episodeSource && (
            <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.6rem' }}>
              Episode guide adapted from <a style={{ color: show.accent }} href={show.episodeSource}>TVmaze</a>
              {' · '}<a style={{ color: show.accent }} href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
              {' · '}IMDb episode numbering
            </p>
          )}
        </div>
      </div>

      {/* 2. CHARACTER PRESENTATION AT THE TOP OF EACH SERIES CARD */}
      <div
        style={{
          marginTop: '1.35rem',
          paddingTop: '1.2rem',
          borderTop: '1px solid var(--border-subtle)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.08rem',
              color: 'var(--text-strong)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem'
            }}
          >
            <Users size={18} color={show.accent} />
            Key Characters & Cast ({show.characters.length})
          </h3>

          <button
            type="button"
            className="filter-chip"
            onClick={() => setShowAllCharacters(!showAllCharacters)}
          >
            {showAllCharacters ? 'Hide Character Bios' : 'Show Character Bios'}
          </button>
        </div>

        {showAllCharacters && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))',
              gap: '0.85rem'
            }}
          >
            {show.characters.map((ch) => (
              <div
                key={ch.name}
                style={{
                  background: 'var(--bg-inset)',
                  border: '1px solid var(--border-subtle)',
                  borderLeft: `3px solid ${show.accent}`,
                  borderRadius: '11px',
                  padding: '0.9rem 1rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.45rem' }}>
                  <div
                    className="entity-avatar"
                    style={{
                      '--accent': show.accent,
                      width: '38px',
                      height: '38px',
                      fontSize: '0.82rem',
                      borderRadius: '9px'
                    }}
                  >
                    {getInitials(ch.name)}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.96rem', color: 'var(--text-strong)', lineHeight: 1.2 }}>
                      {ch.name}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: show.accent, fontWeight: 600 }}>
                      {ch.role} • <span style={{ color: 'var(--text-muted)' }}>{ch.actor}</span>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {ch.bio}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. EPISODE SYNOPSES CONTROLS & SEASON LIST */}
      <div
        style={{
          marginTop: '1.4rem',
          paddingTop: '1.2rem',
          borderTop: '1px solid var(--border-subtle)'
        }}
      >
        <div className="controls-row" style={{ marginBottom: '0.85rem' }}>
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              className="search-input"
              placeholder={`Search all ${allEpisodes.length} ${show.title} episodes by title, code (e.g. S01E01), character, or plot...`}
              value={epSearch}
              onChange={(e) => setEpSearch(e.target.value)}
            />
          </div>

          <div className="chip-group">
            {[
              { id: 'all', label: 'All' },
              { id: 'unwatched', label: 'Unwatched' },
              { id: 'watched', label: 'Watched' }
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                className={`filter-chip ${statusFilter === st.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(st.id)}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="chip-group" style={{ marginBottom: '1rem' }}>
          <button
            type="button"
            className={`filter-chip ${selectedSeason === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedSeason('all')}
          >
            All Seasons ({show.seasons.length})
          </button>
          {show.seasons.map((s) => (
            <button
              key={s.season}
              type="button"
              className={`filter-chip ${selectedSeason === s.season ? 'active' : ''}`}
              onClick={() => {
                setSelectedSeason(s.season);
                setCollapsedSeasons((prev) => ({ ...prev, [s.season]: false }));
              }}
            >
              {s.chipLabel || `Season ${s.season} (${s.episodes.length})`}
            </button>
          ))}
          <button
            type="button"
            className="filter-chip"
            onClick={() => {
              const anyCollapsed = show.seasons.some((s) => collapsedSeasons[s.season]);
              const next = {};
              show.seasons.forEach((s) => {
                next[s.season] = !anyCollapsed;
              });
              setCollapsedSeasons(next);
            }}
          >
            {show.seasons.some((s) => collapsedSeasons[s.season])
              ? 'Expand All Seasons'
              : 'Collapse All Seasons'}
          </button>
        </div>

        {/* Seasons & Episodes */}
        {show.seasons
          .filter((s) => selectedSeason === 'all' || s.season === selectedSeason)
          .map((seasonObj) => {
            const q = epSearch.trim().toLowerCase();
            const visibleEps = seasonObj.episodes.filter((ep) => {
              const fullId = `${show.id}:${ep.code}`;
              const isW = Boolean(watchedTv[fullId]);
              if (statusFilter === 'watched' && !isW) return false;
              if (statusFilter === 'unwatched' && isW) return false;
              if (q) {
                const hay = `${ep.code} ${ep.title} ${ep.synopsis}`.toLowerCase();
                if (!hay.includes(q)) return false;
              }
              return true;
            });

            if (visibleEps.length === 0) return null;

            const seasonIds = seasonObj.episodes.map((e) => `${show.id}:${e.code}`);
            const seasonDoneCount = seasonIds.filter((id) => watchedTv[id]).length;
            const allSeasonDone = seasonDoneCount === seasonIds.length;
            const isCollapsed =
              !q && selectedSeason === 'all' && Boolean(collapsedSeasons[seasonObj.season]);

            return (
              <div key={seasonObj.season} className="cw-arc-card">
                <div
                  className="cw-arc-header"
                  onClick={() => toggleSeasonCollapse(seasonObj.season)}
                >
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="year-badge" style={{ borderColor: show.accent }}>
                        {seasonObj.year}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {seasonDoneCount}/{seasonObj.episodes.length} watched
                      </span>
                    </div>
                    <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.08rem', color: 'var(--text-strong)', marginTop: '0.3rem' }}>
                      {seasonObj.title}
                    </h4>
                    {seasonObj.summary && (
                      <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginTop: '0.18rem' }}>
                        {seasonObj.summary}
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className={`watch-btn ${allSeasonDone ? 'watched' : ''}`}
                      onClick={() => markSeasonWatched(seasonIds, !allSeasonDone)}
                    >
                      <CheckCheck size={15} />
                      {allSeasonDone ? 'Season Completed' : 'Mark Season'}
                    </button>
                    <button
                      type="button"
                      className="watch-btn"
                      onClick={() => toggleSeasonCollapse(seasonObj.season)}
                      aria-label="Toggle season episodes"
                    >
                      {isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                    </button>
                  </div>
                </div>

                {!isCollapsed && (
                  <div>
                    {visibleEps.map((ep) => {
                      const fullId = `${show.id}:${ep.code}`;
                      const isW = Boolean(watchedTv[fullId]);
                      return (
                        <div key={ep.code} className={`cw-episode-row ${isW ? 'watched' : ''}`}>
                          <div className="cw-order-num">#{ep.ep}</div>
                          <div className="cw-code-badge" style={{ borderColor: `color-mix(in srgb, ${show.accent} 45%, transparent)` }}>
                            {ep.code}
                          </div>
                          <div>
                            <strong style={{ color: 'var(--text-strong)', fontSize: '0.96rem' }}>
                              {ep.title}
                            </strong>
                            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.15rem', lineHeight: 1.55 }}>
                              {ep.synopsis}
                            </div>
                          </div>
                          <div className="cw-episode-actions">
                            {IMDB_EPISODE_RATINGS[fullId] && (
                              <a
                                className="imdb-badge"
                                href={`https://www.imdb.com/title/${IMDB_EPISODE_RATINGS[fullId][2]}/`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`Nota IMDb: ${IMDB_EPISODE_RATINGS[fullId][0].toFixed(1)}/10 din ${IMDB_EPISODE_RATINGS[fullId][1].toLocaleString('ro-RO')} voturi`}
                              >
                                <span className="imdb-badge-logo">IMDb</span>
                                <span className="imdb-badge-score">★ {IMDB_EPISODE_RATINGS[fullId][0].toFixed(1)}</span>
                              </a>
                            )}
                            <button
                              type="button"
                              className={`watch-btn ${isW ? 'watched' : ''}`}
                              onClick={() => toggleWatchedTv(fullId)}
                            >
                              {isW ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                              {isW ? 'Watched' : 'Watch'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </section>
  );
}

const TOP_EPISODES = (() => {
  const seen = new Set();
  const list = [];
  for (const show of ALL_PRESTIGE_SHOWS) {
    for (const season of show.seasons) {
      for (const ep of season.episodes) {
        const fullId = `${show.id}:${ep.code}`;
        const rating = IMDB_EPISODE_RATINGS[fullId];
        if (!rating || seen.has(rating[2])) continue;
        seen.add(rating[2]);
        list.push({ show, ep, fullId, rating });
      }
    }
  }
  return list.sort((a, b) => b.rating[0] - a.rating[0] || b.rating[1] - a.rating[1]).slice(0, 100);
})();

function TopEpisodesList({ watchedTv, toggleWatchedTv, onOpenShow }) {
  return (
    <section className="cw-arc-card">
      <div style={{ padding: '1.1rem 1.25rem' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.74rem', fontWeight: 700, color: '#f5c518', letterSpacing: '0.06em' }}>
          TOP 100 // IMDb EPISODE RATINGS
        </div>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--text-strong)', marginTop: '0.2rem' }}>
          The 100 highest-rated episodes across all {ALL_PRESTIGE_SHOWS.length} series
        </h3>
        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
          Ranked by IMDb rating, ties broken by number of votes. Two-part episodes that IMDb rates as one count once.
        </div>
      </div>
      {TOP_EPISODES.map(({ show, ep, fullId, rating }, i) => {
        const isW = Boolean(watchedTv[fullId]);
        return (
          <div key={fullId} className={`cw-episode-row ${isW ? 'watched' : ''}`}>
            <div className="cw-order-num" style={{ color: i < 10 ? '#f5c518' : undefined }}>#{i + 1}</div>
            <div className="cw-code-badge" style={{ borderColor: `color-mix(in srgb, ${show.accent} 45%, transparent)` }}>
              {ep.code}
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenShow(show.id)}
                style={{ display: 'block', textAlign: 'left', background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: show.accent, fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.03em', textTransform: 'uppercase' }}
              >
                {show.title}
              </button>
              <strong style={{ display: 'block', color: 'var(--text-strong)', fontSize: '0.96rem' }}>{ep.title}</strong>
              <div className="top-ep-synopsis">{ep.synopsis}</div>
            </div>
            <div className="cw-episode-actions">
              <ImdbBadge rating={rating} />
              <button
                type="button"
                className={`watch-btn ${isW ? 'watched' : ''}`}
                onClick={() => toggleWatchedTv(fullId)}
              >
                {isW ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                {isW ? 'Watched' : 'Watch'}
              </button>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default function PrestigeSeriesView({
  initialShowId = 'all',
  watchedTv,
  toggleWatchedTv,
  markSeasonWatched
}) {
  const [activeShowFilter, setActiveShowFilter] = useState(initialShowId);

  const totalAllEpisodes = useMemo(
    () => ALL_PRESTIGE_SHOWS.reduce((sum, s) => sum + s.episodesCount, 0),
    []
  );

  const visibleShows = useMemo(() => {
    if (activeShowFilter === 'all') return ALL_PRESTIGE_SHOWS;
    return ALL_PRESTIGE_SHOWS.filter((s) => s.id === activeShowFilter);
  }, [activeShowFilter]);

  return (
    <div>
      {/* Series Selector Bar */}
      <div className="controls-panel" style={{ marginBottom: '1.5rem' }}>
        <div className="controls-row">
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.74rem', fontWeight: 700, color: 'var(--rebel-orange-text)', letterSpacing: '0.06em' }}>
              TELEVISION ARCHIVE // CHARACTERS & COMPLETE EPISODE SYNOPSES
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', color: 'var(--text-strong)', marginTop: '0.15rem' }}>
              Essential Series: Character Dossiers & Every Episode Synopsis
            </h2>
          </div>

          <div className="chip-group mobile-scroll-chips">
            <button
              type="button"
              className={`filter-chip ${activeShowFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveShowFilter('all')}
            >
              All {ALL_PRESTIGE_SHOWS.length} Series ({totalAllEpisodes} Episodes)
            </button>
            <button
              type="button"
              className={`filter-chip ${activeShowFilter === 'top-100' ? 'active' : ''}`}
              onClick={() => setActiveShowFilter('top-100')}
              style={
                activeShowFilter === 'top-100'
                  ? { borderColor: '#f5c518', background: 'color-mix(in srgb, #f5c518 18%, var(--bg-elevated))' }
                  : { borderColor: 'color-mix(in srgb, #f5c518 45%, transparent)' }
              }
            >
              ★ Top 100 IMDb
            </button>
            {ALL_PRESTIGE_SHOWS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`filter-chip ${activeShowFilter === s.id ? 'active' : ''}`}
                onClick={() => setActiveShowFilter(s.id)}
                style={
                  activeShowFilter === s.id
                    ? { borderColor: s.accent, background: `color-mix(in srgb, ${s.accent} 18%, var(--bg-elevated))` }
                    : undefined
                }
              >
                {s.title} ({s.episodesCount})
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeShowFilter === 'top-100' && (
        <TopEpisodesList watchedTv={watchedTv} toggleWatchedTv={toggleWatchedTv} onOpenShow={(id) => { setActiveShowFilter(id); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
      )}

      {visibleShows.map((show) => (
        <SingleSeriesCard
          key={`${show.id}-${visibleShows.length === 1 ? 'single' : 'multi'}`}
          show={show}
          watchedTv={watchedTv}
          toggleWatchedTv={toggleWatchedTv}
          markSeasonWatched={markSeasonWatched}
          isSingleShow={visibleShows.length === 1}
        />
      ))}
    </div>
  );
}
