import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';

const EASE = [0.22, 1, 0.36, 1];

export function WelcomeSection({ onEnterCelebration }) {
  return (
    <motion.section
      key="page-home-hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        transition: { duration: 0.85, ease: EASE },
      }}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden px-4 py-12 sm:py-16 bg-[#1C050E]"
    >
      {/* Ambient blurred royal backdrop fill for portrait mobile screens */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(75, 16, 36, 0.65) 0%, #1C050E 75%)',
        }}
        aria-hidden="true"
      />

      {/* Uploaded Video: object-contain on mobile (shows complete stage), object-cover on desktop */}
      <video
        src="/video/welcome-bg.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-contain md:object-cover object-center blur-[6px] md:blur-[8px] md:scale-105 pointer-events-none select-none"
      />

      {/* Subtle readability scrim */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(20,4,10,0.45) 0%, rgba(20,4,10,0.28) 48%, rgba(20,4,10,0.58) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Sequential One-by-One Text Reveal */}
      <div className="relative z-10 max-w-2xl w-full text-center px-3 sm:px-6 py-6 flex flex-col items-center">
        {/* 1. Top Heading */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.75, ease: EASE }}
          className="font-display text-[11px] sm:text-sm tracking-[0.28em] sm:tracking-[0.38em] uppercase text-[#FFF9EF] drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] mb-4 sm:mb-5"
        >
          THE WEDDING CELEBRATION
        </motion.p>

        {/* 2. Groom Name */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.8, ease: EASE }}
          className="font-script text-[clamp(3.1rem,13vw,5.5rem)] leading-[1.08] text-[#FFF9EF] drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]"
        >
          {WEDDING_DATA.groom.name}
        </motion.h1>

        {/* 3. Ampersand */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.65, ease: EASE }}
          className="font-serif-royal italic text-2xl sm:text-3xl text-[#E9D9B8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] my-0.5 sm:my-1"
        >
          &amp;
        </motion.p>

        {/* 4. Bride Name */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 0.8, ease: EASE }}
          className="font-script text-[clamp(2.9rem,12vw,5.5rem)] leading-[1.1] text-[#FFF9EF] drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]"
        >
          {WEDDING_DATA.bride.name}{' '}
          <span className="font-serif-royal italic text-[clamp(1.25rem,5vw,2.25rem)] text-[#E9D9B8] whitespace-nowrap">
            ({WEDDING_DATA.bride.nickname})
          </span>
        </motion.h2>

        {/* 5. Wedding Date */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.05, duration: 0.75, ease: EASE }}
          className="font-display text-xs sm:text-base tracking-[0.26em] sm:tracking-[0.34em] uppercase text-[#FFF9EF] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] mt-5 mb-7 sm:mt-6 sm:mb-8"
        >
          11 DECEMBER 2026
        </motion.p>

        {/* 6. Enter Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.75, ease: EASE }}
        >
          <button type="button" onClick={onEnterCelebration} className="royal-btn">
            <Sparkles size={15} />
            <span>ENTER THE CELEBRATION</span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
