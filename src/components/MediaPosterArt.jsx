import React from 'react';

// Postere vectoriale cinematice personalizate pentru fiecare producție Canon
// Funcționează 100% instant și offline, cu simbolistică iconică pentru fiecare film/serial.

const POSTER_THEMES = {
  'the-acolyte': {
    bg1: '#1a1025',
    bg2: '#451a03',
    accent: '#f59e0b',
    secondary: '#ef4444',
    motif: 'eclipse-saber',
    tagline: 'HIGH REPUBLIC • 132 BBY'
  },
  'tales-of-the-jedi-dooku': {
    bg1: '#0f172a',
    bg2: '#3b0764',
    accent: '#c084fc',
    secondary: '#ef4444',
    motif: 'jedi-tree',
    tagline: 'FALL OF DOOKU • 68–32 BBY'
  },
  'phantom-menace': {
    bg1: '#2a0a12',
    bg2: '#0c192c',
    accent: '#ef4444',
    secondary: '#22c55e',
    motif: 'maul-duel',
    tagline: 'EPISODE I • 32 BBY'
  },
  'attack-of-the-clones': {
    bg1: '#2c1206',
    bg2: '#0f1d35',
    accent: '#f97316',
    secondary: '#38bdf8',
    motif: 'clone-helm-arena',
    tagline: 'EPISODE II • 22 BBY'
  },
  'the-clone-wars': {
    bg1: '#081b33',
    bg2: '#2e1018',
    accent: '#38bdf8',
    secondary: '#f97316',
    motif: 'ahsoka-rex',
    tagline: 'SEASONS 1–7 • 22–19 BBY'
  },
  'revenge-of-the-sith': {
    bg1: '#2b0707',
    bg2: '#090d1a',
    accent: '#ef4444',
    secondary: '#38bdf8',
    motif: 'mustafar-clash',
    tagline: 'EPISODE III • 19 BBY'
  },
  'the-bad-batch': {
    bg1: '#171c28',
    bg2: '#331014',
    accent: '#ef4444',
    secondary: '#94a3b8',
    motif: 'skull-99',
    tagline: 'CLONE FORCE 99 • 19–18 BBY'
  },
  solo: {
    bg1: '#271709',
    bg2: '#0c1a2e',
    accent: '#fbbf24',
    secondary: '#38bdf8',
    motif: 'falcon-kessel',
    tagline: 'KESSEL RUN • 13–10 BBY'
  },
  'obi-wan-kenobi-series': {
    bg1: '#291507',
    bg2: '#1e0b16',
    accent: '#38bdf8',
    secondary: '#ef4444',
    motif: 'twin-suns-vader',
    tagline: 'EXILE & DUEL • 9 BBY'
  },
  andor: {
    bg1: '#0a1826',
    bg2: '#291409',
    accent: '#f97316',
    secondary: '#38bdf8',
    motif: 'rebel-dawn-eye',
    tagline: 'SEASONS 1–2 • 5–1 BBY'
  },
  rebels: {
    bg1: '#1e112a',
    bg2: '#2d1606',
    accent: '#f97316',
    secondary: '#38bdf8',
    motif: 'starbird-ghost',
    tagline: 'SEASONS 1–4 • 5–1 BBY'
  },
  'rogue-one': {
    bg1: '#06202a',
    bg2: '#1a120b',
    accent: '#22d3ee',
    secondary: '#f97316',
    motif: 'deathstar-scarif',
    tagline: 'STARDUST • 1–0 BBY'
  },
  'a-new-hope': {
    bg1: '#2b1608',
    bg2: '#09152b',
    accent: '#fbbf24',
    secondary: '#38bdf8',
    motif: 'binary-sunset-ds1',
    tagline: 'EPISODE IV • 0 BBY / 0 ABY'
  },
  'empire-strikes-back': {
    bg1: '#0a192f',
    bg2: '#1e1b38',
    accent: '#7dd3fc',
    secondary: '#ef4444',
    motif: 'hoth-carbonite',
    tagline: 'EPISODE V • 3 ABY'
  },
  'return-of-the-jedi': {
    bg1: '#062419',
    bg2: '#24090e',
    accent: '#22c55e',
    secondary: '#ef4444',
    motif: 'ds2-throne',
    tagline: 'EPISODE VI • 4 ABY'
  },
  'the-mandalorian-s1-s2': {
    bg1: '#0b1f1d',
    bg2: '#26170a',
    accent: '#10b981',
    secondary: '#f59e0b',
    motif: 'mando-visor',
    tagline: 'CLAN OF TWO • 9 ABY'
  },
  'book-of-boba-fett': {
    bg1: '#14241b',
    bg2: '#2b1408',
    accent: '#10b981',
    secondary: '#ef4444',
    motif: 'boba-crest',
    tagline: 'DAIMYO OF TATOOINE • 9 ABY'
  },
  'the-mandalorian-s3': {
    bg1: '#081d29',
    bg2: '#08261e',
    accent: '#38bdf8',
    secondary: '#10b981',
    motif: 'darksaber-mythosaur',
    tagline: 'RECLAIM MANDALORE • 10 ABY'
  },
  'ahsoka-series': {
    bg1: '#0d1329',
    bg2: '#221538',
    accent: '#e2e8f0',
    secondary: '#f59e0b',
    motif: 'world-between-worlds',
    tagline: 'PATH TO PERIDEA • 11 ABY'
  }
};

export default function MediaPosterArt({ mediaId, title, compact = false }) {
  const theme = POSTER_THEMES[mediaId] || POSTER_THEMES['a-new-hope'];
  const gradId = `grad-${mediaId}-${compact ? 'sm' : 'lg'}`;
  const glowId = `glow-${mediaId}-${compact ? 'sm' : 'lg'}`;

  return (
    <div
      style={{
        width: compact ? '132px' : '100%',
        height: compact ? '176px' : '210px',
        borderRadius: '12px',
        overflow: 'hidden',
        border: `1px solid color-mix(in srgb, ${theme.accent} 42%, transparent)`,
        flexShrink: 0,
        position: 'relative',
        boxShadow: '0 10px 24px rgba(0,0,0,0.45)'
      }}
    >
      <svg
        viewBox="0 0 240 320"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-label={title}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={theme.bg1} />
            <stop offset="100%" stopColor={theme.bg2} />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="42%" r="52%">
            <stop offset="0%" stopColor={theme.accent} stopOpacity="0.34" />
            <stop offset="100%" stopColor={theme.bg1} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="240" height="320" fill={`url(#${gradId})`} />
        <rect width="240" height="320" fill={`url(#${glowId})`} />

        {/* Subtle Starfield */}
        <circle cx="28" cy="36" r="1.2" fill="#fff" opacity="0.6" />
        <circle cx="204" cy="48" r="1.4" fill="#fff" opacity="0.5" />
        <circle cx="62" cy="88" r="1" fill="#fff" opacity="0.4" />
        <circle cx="188" cy="112" r="1.2" fill="#fff" opacity="0.55" />
        <circle cx="42" cy="190" r="1.1" fill="#fff" opacity="0.35" />
        <circle cx="210" cy="205" r="1.3" fill="#fff" opacity="0.45" />

        {/* Framing HUD Lines */}
        <rect
          x="12"
          y="12"
          width="216"
          height="296"
          rx="8"
          fill="none"
          stroke={theme.accent}
          strokeOpacity="0.28"
          strokeWidth="1"
        />

        {/* Custom Iconic Artwork Per Production */}
        {theme.motif === 'binary-sunset-ds1' && (
          <g>
            {/* Death Star silhouette in upper sky */}
            <circle cx="165" cy="86" r="44" fill="none" stroke={theme.secondary} strokeOpacity="0.4" strokeWidth="1.5" />
            <circle cx="150" cy="72" r="12" fill="none" stroke={theme.secondary} strokeOpacity="0.5" strokeWidth="1.3" />
            <line x1="121" y1="86" x2="209" y2="86" stroke={theme.secondary} strokeOpacity="0.35" />
            {/* Tatooine Binary Suns */}
            <circle cx="88" cy="148" r="24" fill={theme.accent} opacity="0.88" />
            <circle cx="136" cy="172" r="15" fill="#fb923c" opacity="0.82" />
            <path d="M12 222 Q85 204 228 224 L228 308 L12 308 Z" fill="#090c15" opacity="0.9" />
          </g>
        )}

        {theme.motif === 'deathstar-scarif' && (
          <g>
            {/* Huge Death Star rising inverted on horizon */}
            <circle cx="120" cy="132" r="64" fill="rgba(255,255,255,0.05)" stroke={theme.accent} strokeWidth="1.8" strokeOpacity="0.65" />
            <circle cx="120" cy="162" r="17" fill="none" stroke={theme.accent} strokeWidth="1.8" />
            <circle cx="120" cy="162" r="4" fill="#4ade80" />
            {/* Scarif Citadel Tower */}
            <polygon points="113,245 120,145 127,245" fill="#050811" stroke={theme.secondary} strokeWidth="1.2" />
            <line x1="120" y1="145" x2="120" y2="95" stroke={theme.accent} strokeWidth="1.6" strokeDasharray="3 3" />
            <rect x="12" y="232" width="216" height="76" fill="#061621" opacity="0.92" />
          </g>
        )}

        {theme.motif === 'rebel-dawn-eye' && (
          <g>
            {/* Eye of Aldhani & Starbird */}
            <ellipse cx="120" cy="128" rx="74" ry="38" fill="none" stroke={theme.secondary} strokeWidth="1.5" strokeDasharray="5 3" />
            <circle cx="120" cy="128" r="36" fill="none" stroke={theme.accent} strokeWidth="2.2" />
            {/* Rebel Starbird Stylized */}
            <path
              d="M120 82 C113 114, 92 126, 86 154 C98 138, 112 138, 120 168 C128 138, 142 138, 154 154 C148 126, 127 114, 120 82 Z"
              fill={theme.accent}
              opacity="0.9"
            />
            <line x1="40" y1="210" x2="200" y2="210" stroke={theme.accent} strokeOpacity="0.4" />
          </g>
        )}

        {theme.motif === 'ahsoka-rex' && (
          <g>
            {/* Republic Cog / 501st + Ahsoka Fulcrum markings */}
            <circle cx="120" cy="132" r="56" fill="none" stroke={theme.accent} strokeWidth="2.5" strokeDasharray="18 8" />
            <circle cx="120" cy="132" r="38" fill="none" stroke={theme.secondary} strokeWidth="1.8" />
            {/* Crossing twin lightsabers */}
            <line x1="65" y1="192" x2="175" y2="82" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
            <line x1="175" y1="192" x2="65" y2="82" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {theme.motif === 'starbird-ghost' && (
          <g>
            {/* Phoenix Starbird + Ghost diamond */}
            <polygon points="120,68 176,134 120,198 64,134" fill="none" stroke={theme.secondary} strokeWidth="1.8" />
            <path
              d="M120 84 C110 118, 84 128, 78 160 C96 144, 111 146, 120 176 C129 146, 144 144, 162 160 C156 128, 130 118, 120 84 Z"
              fill={theme.accent}
            />
          </g>
        )}

        {theme.motif === 'mando-visor' && (
          <g>
            {/* Iconic Mandalorian T-Visor Helmet */}
            <path
              d="M78 96 C78 66, 162 66, 162 96 L166 172 L138 192 L132 136 L108 136 L102 192 L74 172 Z"
              fill="rgba(16, 185, 129, 0.16)"
              stroke={theme.accent}
              strokeWidth="2.6"
            />
            <polygon points="82,118 158,118 128,132 128,186 112,186 112,132" fill="#05070d" stroke={theme.secondary} strokeWidth="1.2" />
          </g>
        )}

        {theme.motif === 'boba-crest' && (
          <g>
            <path
              d="M78 96 C78 66, 162 66, 162 96 L166 172 L138 192 L132 136 L108 136 L102 192 L74 172 Z"
              fill="rgba(239, 68, 68, 0.16)"
              stroke={theme.accent}
              strokeWidth="2.6"
            />
            <line x1="162" y1="92" x2="162" y2="54" stroke={theme.secondary} strokeWidth="2.5" />
            <rect x="156" y="48" width="14" height="7" fill={theme.secondary} />
            <polygon points="82,118 158,118 128,132 128,186 112,186 112,132" fill="#05070d" stroke={theme.secondary} strokeWidth="1.4" />
          </g>
        )}

        {theme.motif === 'darksaber-mythosaur' && (
          <g>
            <circle cx="120" cy="136" r="54" fill="none" stroke={theme.secondary} strokeWidth="1.6" strokeDasharray="6 4" />
            {/* Glowing Darksaber Blade */}
            <polygon points="116,198 117,62 127,76 124,198" fill="#020617" stroke="#ffffff" strokeWidth="2.4" />
          </g>
        )}

        {theme.motif === 'world-between-worlds' && (
          <g>
            {/* World Between Worlds Star Map Rings */}
            <circle cx="120" cy="132" r="64" fill="none" stroke={theme.secondary} strokeWidth="1.6" />
            <circle cx="120" cy="132" r="44" fill="none" stroke={theme.accent} strokeWidth="1.8" strokeDasharray="8 4" />
            <circle cx="120" cy="132" r="18" fill="none" stroke={theme.secondary} strokeWidth="1.5" />
            <line x1="52" y1="132" x2="188" y2="132" stroke={theme.accent} strokeOpacity="0.5" />
            <line x1="120" y1="64" x2="120" y2="200" stroke={theme.accent} strokeOpacity="0.5" />
          </g>
        )}

        {theme.motif === 'mustafar-clash' && (
          <g>
            {/* Twin Blue Clash over Lava Horizon */}
            <path d="M12 216 Q72 184 120 208 T228 202 L228 308 L12 308 Z" fill="#dc2626" opacity="0.38" />
            <line x1="58" y1="186" x2="178" y2="76" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="182" y1="186" x2="62" y2="76" stroke="#60a5fa" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="120" cy="131" r="14" fill="#ffffff" opacity="0.75" />
          </g>
        )}

        {theme.motif === 'hoth-carbonite' && (
          <g>
            <circle cx="120" cy="118" r="48" fill="none" stroke={theme.accent} strokeWidth="1.8" />
            <line x1="65" y1="178" x2="165" y2="78" stroke="#38bdf8" strokeWidth="3.8" strokeLinecap="round" />
            <line x1="175" y1="178" x2="75" y2="78" stroke="#ef4444" strokeWidth="3.8" strokeLinecap="round" />
          </g>
        )}

        {theme.motif === 'ds2-throne' && (
          <g>
            {/* Unfinished Death Star II + Green Saber */}
            <path d="M 155 76 A 54 54 0 1 0 168 158" fill="none" stroke={theme.secondary} strokeWidth="2.2" />
            <circle cx="105" cy="108" r="13" fill="none" stroke={theme.secondary} strokeWidth="1.5" />
            <line x1="120" y1="196" x2="120" y2="66" stroke={theme.accent} strokeWidth="4.2" strokeLinecap="round" />
          </g>
        )}

        {theme.motif === 'maul-duel' && (
          <g>
            <line x1="42" y1="132" x2="198" y2="132" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="108" y="129" width="24" height="6" rx="2" fill="#94a3b8" />
            <circle cx="120" cy="132" r="46" fill="none" stroke={theme.secondary} strokeOpacity="0.45" strokeWidth="1.5" />
          </g>
        )}

        {theme.motif === 'twin-suns-vader' && (
          <g>
            <circle cx="96" cy="118" r="20" fill="#f59e0b" opacity="0.8" />
            <circle cx="144" cy="136" r="13" fill="#ef4444" opacity="0.8" />
            <line x1="72" y1="184" x2="158" y2="82" stroke="#38bdf8" strokeWidth="3.8" strokeLinecap="round" />
            <line x1="168" y1="184" x2="82" y2="82" stroke="#ef4444" strokeWidth="3.8" strokeLinecap="round" />
          </g>
        )}

        {['eclipse-saber', 'jedi-tree', 'clone-helm-arena', 'skull-99', 'falcon-kessel'].includes(theme.motif) && (
          <g>
            <circle cx="120" cy="128" r="48" fill="none" stroke={theme.accent} strokeWidth="2" />
            <polygon points="120,76 164,154 76,154" fill="none" stroke={theme.secondary} strokeWidth="1.8" />
            <circle cx="120" cy="128" r="12" fill={theme.accent} opacity="0.7" />
          </g>
        )}

        {/* Bottom Gradient Banner for Typography */}
        <rect x="0" y="218" width="240" height="102" fill="rgba(5, 7, 15, 0.84)" />
        <line x1="16" y1="220" x2="224" y2="220" stroke={theme.accent} strokeOpacity="0.55" strokeWidth="1.2" />

        <text
          x="120"
          y="244"
          textAnchor="middle"
          fill={theme.accent}
          fontSize="9.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="0.5"
        >
          {theme.tagline}
        </text>
        <foreignObject x="16" y="250" width="208" height="58">
          <div
            xmlns="http://www.w3.org/1999/xhtml"
            style={{
              color: '#f8fafc',
              fontFamily: 'Plus Jakarta Sans, Inter, sans-serif',
              fontSize: compact ? '12px' : '13px',
              fontWeight: 700,
              textAlign: 'center',
              lineHeight: 1.2,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {title.replace('Star Wars: ', '')}
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}
