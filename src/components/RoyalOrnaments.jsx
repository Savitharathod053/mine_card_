import React from 'react';
import { motion } from 'framer-motion';

export function RoyalCrestEmblem({ size = 136, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      className={className}
      aria-label="Shivaram and Kajal Royal Wedding Crest"
    >
      <defs>
        <linearGradient id="crestGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9EEC4" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9C7519" />
        </linearGradient>
        <radialGradient id="crestGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(212, 175, 55, 0.28)" />
          <stop offset="100%" stopColor="rgba(212, 175, 55, 0)" />
        </radialGradient>
      </defs>

      <circle cx="90" cy="90" r="84" fill="url(#crestGlow)" />

      {/* Outer scalloped mandala ring */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '90px 90px' }}
      >
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={i}
            d="M90 12 C95 22, 100 22, 102 15"
            fill="none"
            stroke="url(#crestGold)"
            strokeWidth="1.2"
            opacity="0.7"
            transform={`rotate(${i * 22.5} 90 90)`}
          />
        ))}
        <circle
          cx="90"
          cy="90"
          r="72"
          fill="none"
          stroke="url(#crestGold)"
          strokeWidth="1"
          strokeDasharray="3 4"
          opacity="0.75"
        />
      </motion.g>

      {/* Inner lotus ring */}
      <circle cx="90" cy="90" r="60" fill="rgba(42, 7, 13, 0.72)" stroke="url(#crestGold)" strokeWidth="1.6" />
      <circle cx="90" cy="90" r="53" fill="none" stroke="url(#crestGold)" strokeWidth="0.8" opacity="0.65" />

      {/* Top & bottom lotus crown */}
      <path
        d="M90 28 C95 36, 102 38, 106 34 C102 42, 95 45, 90 46 C85 45, 78 42, 74 34 C78 38, 85 36, 90 28 Z"
        fill="url(#crestGold)"
        opacity="0.88"
      />
      <path
        d="M90 152 C95 144, 102 142, 106 146 C102 138, 95 135, 90 134 C85 135, 78 138, 74 146 C78 142, 85 144, 90 152 Z"
        fill="url(#crestGold)"
        opacity="0.88"
      />

      {/* Monogram */}
      <text
        x="90"
        y="99"
        textAnchor="middle"
        fill="url(#crestGold)"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="36"
        fontWeight="600"
        letterSpacing="2"
      >
        Sita
      </text>
    </svg>
  );
}

export function OrnamentalDivider({ light = false, className = '' }) {
  const stroke = light ? '#F5E6B3' : '#B68920';
  return (
    <div className={`flex items-center justify-center gap-3 my-4 ${className}`} aria-hidden="true">
      <svg width="220" height="28" viewBox="0 0 220 28" className="max-w-full">
        <path d="M8 14 H82" stroke={stroke} strokeWidth="1" opacity="0.7" />
        <path d="M138 14 H212" stroke={stroke} strokeWidth="1" opacity="0.7" />
        <circle cx="86" cy="14" r="2.2" fill={stroke} />
        <circle cx="134" cy="14" r="2.2" fill={stroke} />
        {/* Center Lotus */}
        <path
          d="M110 4 C113 10, 118 11, 122 9 C119 15, 115 18, 110 20 C105 18, 101 15, 98 9 C102 11, 107 10, 110 4 Z"
          fill={stroke}
          opacity="0.92"
        />
        <path
          d="M110 20 L114 24 L110 26 L106 24 Z"
          fill={stroke}
          opacity="0.75"
        />
      </svg>
    </div>
  );
}

export function CornerFiligree({ position = 'top-left', color = '#D4AF37' }) {
  const transforms = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  const posClasses = {
    'top-left': 'top-3 left-3',
    'top-right': 'top-3 right-3',
    'bottom-left': 'bottom-3 left-3',
    'bottom-right': 'bottom-3 right-3',
  };

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      className={`pointer-events-none absolute ${posClasses[position]}`}
      style={{ transform: transforms[position] }}
      aria-hidden="true"
    >
      <path d="M4 52 V14 C4 8, 8 4, 14 4 H52" fill="none" stroke={color} strokeWidth="1.4" opacity="0.8" />
      <path d="M10 46 V18 C10 13, 13 10, 18 10 H46" fill="none" stroke={color} strokeWidth="0.8" opacity="0.55" />
      <path
        d="M14 14 C20 14, 24 18, 24 24 C18 24, 14 20, 14 14 Z"
        fill={color}
        opacity="0.75"
      />
      <circle cx="10" cy="10" r="2.2" fill={color} />
    </svg>
  );
}

export function HangingLantern({ delay = 0, height = 96, className = '' }) {
  return (
    <motion.div
      className={`pointer-events-none select-none ${className}`}
      animate={{ rotate: [-2.2, 2.2, -2.2] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{ transformOrigin: 'top center' }}
      aria-hidden="true"
    >
      <svg width="48" height={height} viewBox="0 0 48 110">
        <line x1="24" y1="0" x2="24" y2="34" stroke="#D4AF37" strokeWidth="1.4" />
        <circle cx="24" cy="36" r="3" fill="#D4AF37" />
        <path d="M14 44 L24 37 L34 44 Z" fill="#B8860B" stroke="#F5E6B3" strokeWidth="0.8" />
        <path
          d="M14 44 L34 44 L37 64 L31 82 L17 82 L11 64 Z"
          fill="rgba(255, 206, 107, 0.25)"
          stroke="#D4AF37"
          strokeWidth="1.3"
        />
        <ellipse cx="24" cy="63" rx="6" ry="11" fill="rgba(255, 224, 130, 0.72)" />
        <ellipse cx="24" cy="64" rx="3" ry="6" fill="#FFF7D6" />
        <path d="M17 82 L31 82 L24 91 Z" fill="#B8860B" stroke="#F5E6B3" strokeWidth="0.8" />
        <line x1="24" y1="91" x2="24" y2="104" stroke="#D4AF37" strokeWidth="1.2" />
        <circle cx="24" cy="105" r="2.5" fill="#F5E6B3" />
      </svg>
    </motion.div>
  );
}

export function MarigoldGarland({ className = '' }) {
  return (
    <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 72" className="w-full h-12 md:h-16" preserveAspectRatio="none">
        {Array.from({ length: 12 }).map((_, i) => {
          const x = i * 100;
          return (
            <g key={i}>
              <path
                d={`M ${x} 4 Q ${x + 50} 58 ${x + 100} 4`}
                fill="none"
                stroke="#3E6B3E"
                strokeWidth="2.5"
                opacity="0.85"
              />
              {[0.18, 0.34, 0.5, 0.66, 0.82].map((t, j) => {
                const cx = x + t * 100;
                const cy = 4 + 4 * t * (1 - t) * 28;
                const isPink = (i + j) % 3 === 0;
                return (
                  <g key={j}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={j === 2 ? 7 : 5.5}
                      fill={isPink ? '#D98A9C' : j % 2 === 0 ? '#F29F05' : '#F7C948'}
                      stroke="#7A1D2B"
                      strokeWidth="0.7"
                    />
                    <circle cx={cx} cy={cy} r="2" fill="#FFF3C4" opacity="0.8" />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function PeacockMotif({ flip = false, className = '' }) {
  return (
    <motion.svg
      width="92"
      height="92"
      viewBox="0 0 100 100"
      className={className}
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="peacockGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8E7B0" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>
      {/* Tail feathers */}
      <path
        d="M52 72 C24 72, 12 46, 20 26 C32 34, 42 48, 52 72 Z"
        fill="rgba(212, 175, 55, 0.2)"
        stroke="url(#peacockGold)"
        strokeWidth="1.2"
      />
      <circle cx="25" cy="36" r="3" fill="#D98A9C" />
      <circle cx="33" cy="46" r="2.5" fill="#F5E6B3" />
      <circle cx="29" cy="56" r="2.5" fill="#D98A9C" />
      {/* Body & neck */}
      <path
        d="M50 74 C52 58, 54 44, 62 34 C66 29, 73 29, 75 34 C76 38, 70 40, 67 44 C64 50, 66 64, 58 74 Z"
        fill="url(#peacockGold)"
      />
      {/* Crown */}
      <line x1="69" y1="29" x2="67" y2="21" stroke="#F5E6B3" strokeWidth="1" />
      <line x1="72" y1="29" x2="73" y2="21" stroke="#F5E6B3" strokeWidth="1" />
      <circle cx="67" cy="20" r="1.5" fill="#F5E6B3" />
      <circle cx="73" cy="20" r="1.5" fill="#F5E6B3" />
      {/* Beak */}
      <path d="M75 33 L82 34 L75 36 Z" fill="#F5E6B3" />
    </motion.svg>
  );
}

export function ElephantMotif({ flip = false, className = '' }) {
  return (
    <svg
      width="96"
      height="78"
      viewBox="0 0 120 96"
      className={className}
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="elephantGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E6B3" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>
      {/* Body */}
      <path
        d="M28 54 C28 36, 44 28, 66 28 C82 28, 92 36, 94 48 C100 50, 108 46, 108 38 C112 44, 110 58, 96 58 L90 58 L90 80 L79 80 L79 62 L66 62 L66 80 L55 80 L55 62 L44 62 L44 80 L33 80 L33 58 Z"
        fill="url(#elephantGold)"
        opacity="0.9"
      />
      {/* Ceremonial saddle cloth */}
      <path d="M44 30 H72 L76 54 H40 Z" fill="#6B1422" stroke="#F5E6B3" strokeWidth="1.2" />
      <circle cx="58" cy="42" r="4" fill="#D4AF37" />
      {/* Raised auspicious trunk */}
      <path d="M90 36 C96 34, 101 38, 101 44" fill="none" stroke="#4A0E17" strokeWidth="1.2" />
      <circle cx="84" cy="38" r="1.8" fill="#4A0E17" />
    </svg>
  );
}

export function EventIllustration({ type }) {
  switch (type) {
    case 'haldi':
      return (
        <svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true">
          <circle cx="34" cy="34" r="30" fill="rgba(224, 159, 31, 0.14)" stroke="#D4AF37" strokeWidth="1.2" />
          {/* Urli bowl with turmeric & marigold */}
          <path d="M16 36 C16 49, 52 49, 52 36 Z" fill="#D4AF37" />
          <ellipse cx="34" cy="36" rx="18" ry="5" fill="#F2B705" />
          <circle cx="27" cy="34" r="4" fill="#F59E0B" />
          <circle cx="35" cy="33" r="4.5" fill="#D98A9C" />
          <circle cx="42" cy="34" r="3.5" fill="#FBBF24" />
          <path d="M22 26 Q28 19 34 25 Q40 19 46 26" fill="none" stroke="#5A8F5A" strokeWidth="1.8" />
        </svg>
      );
    case 'mehendi':
      return (
        <svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true">
          <circle cx="34" cy="34" r="30" fill="rgba(63, 125, 88, 0.14)" stroke="#D4AF37" strokeWidth="1.2" />
          {/* Paisley / Henna motif */}
          <path
            d="M36 16 C48 20, 50 38, 38 48 C28 56, 18 46, 22 34 C25 25, 32 24, 36 16 Z"
            fill="none"
            stroke="#3F7D58"
            strokeWidth="2.2"
          />
          <circle cx="33" cy="38" r="5" fill="none" stroke="#D4AF37" strokeWidth="1.6" />
          <circle cx="33" cy="38" r="2" fill="#3F7D58" />
          <circle cx="44" cy="24" r="1.8" fill="#D98A9C" />
          <circle cx="24" cy="26" r="1.8" fill="#D98A9C" />
        </svg>
      );
    case 'wedding':
      return (
        <svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true">
          <circle cx="34" cy="34" r="30" fill="rgba(140, 29, 46, 0.14)" stroke="#D4AF37" strokeWidth="1.2" />
          {/* Sacred mandap arch & kalash/flame */}
          <path d="M18 48 V26 Q34 14 50 26 V48" fill="none" stroke="#8C1D2E" strokeWidth="2.2" />
          <path d="M28 46 C28 38, 40 38, 40 46 Z" fill="#D4AF37" />
          <path d="M34 25 C38 31, 38 36, 34 38 C30 36, 30 31, 34 25 Z" fill="#F29F05" />
          <circle cx="34" cy="33" r="1.8" fill="#FFF3C4" />
        </svg>
      );
    case 'reception':
    default:
      return (
        <svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true">
          <circle cx="34" cy="34" r="30" fill="rgba(184, 134, 11, 0.14)" stroke="#D4AF37" strokeWidth="1.2" />
          {/* Royal chandelier / lamp */}
          <line x1="34" y1="12" x2="34" y2="24" stroke="#B8860B" strokeWidth="1.8" />
          <path d="M20 28 Q34 20 48 28" fill="none" stroke="#D4AF37" strokeWidth="2" />
          <circle cx="22" cy="33" r="3" fill="#F5E6B3" stroke="#B8860B" strokeWidth="1" />
          <circle cx="34" cy="36" r="3.5" fill="#F5E6B3" stroke="#B8860B" strokeWidth="1" />
          <circle cx="46" cy="33" r="3" fill="#F5E6B3" stroke="#B8860B" strokeWidth="1" />
          <path d="M28 46 L34 52 L40 46" fill="none" stroke="#D98A9C" strokeWidth="1.6" />
        </svg>
      );
  }
}
