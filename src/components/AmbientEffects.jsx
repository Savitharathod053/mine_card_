import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RoyalCrestEmblem } from './RoyalOrnaments';

export function GoldenParticles({ count = 22, className = '' }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 98}%`,
        top: `${(i * 53 + 7) % 94}%`,
        size: 2 + (i % 4),
        duration: 4 + (i % 5) * 1.1,
        delay: (i % 7) * 0.45,
      })),
    [count]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: 'radial-gradient(circle, #FFF5CC 0%, #D4AF37 65%, transparent 100%)',
            boxShadow: '0 0 8px rgba(212, 175, 55, 0.7)',
          }}
          animate={{
            y: [-10, -34, -10],
            opacity: [0.2, 0.9, 0.2],
            scale: [0.85, 1.3, 0.85],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export function FloatingPetals({ count = 14, className = '' }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: `${(i * 29 + 5) % 96}%`,
        duration: 9 + (i % 6) * 1.8,
        delay: (i % 8) * 0.9,
        size: 11 + (i % 4) * 3,
        isMarigold: i % 3 === 0,
        drift: (i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 12),
      })),
    [count]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute -top-8"
          style={{ left: p.left }}
          animate={{
            y: ['0vh', '105vh'],
            x: [0, p.drift, -p.drift * 0.5, p.drift * 0.6],
            rotate: [0, 140, 290, 420],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        >
          <svg width={p.size} height={p.size * 1.25} viewBox="0 0 18 22">
            <path
              d="M9 1 C15 6, 17 14, 9 21 C1 14, 3 6, 9 1 Z"
              fill={p.isMarigold ? '#F2A922' : '#E89EB0'}
              opacity="0.85"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function PagePreloader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center royal-maroon-surface px-6 text-center"
        >
          <motion.div
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex flex-col items-center gap-4"
          >
            <RoyalCrestEmblem size={118} />
            <p
              className="font-display text-xs tracking-[0.35em] uppercase"
              style={{ color: '#F5E6B3' }}
            >
              Entering the Royal Celebration
            </p>
            <div className="w-44 h-[2px] rounded-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full"
                style={{ background: 'linear-gradient(90deg, #AA8220, #F5E6B3, #D4AF37)' }}
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.25, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
