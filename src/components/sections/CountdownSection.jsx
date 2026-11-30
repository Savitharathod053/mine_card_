import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../../data/weddingData';
import { OrnamentalDivider } from '../RoyalOrnaments';

function computeTimeLeft(targetIso) {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: diff === 0 };
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(WEDDING_DATA.weddingDate.isoTarget));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(WEDDING_DATA.weddingDate.isoTarget));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative py-14 sm:py-24 parchment-surface overflow-hidden"
    >
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="font-display text-xs sm:text-sm tracking-[0.3em] uppercase text-[#4B1024] mb-3">
            11 DECEMBER 2026
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold text-[#300B19] leading-tight">
            THE COUNTDOWN TO FOREVER
          </h2>
          <OrnamentalDivider />
          <p className="text-sm sm:text-base text-[#5C3542]">
            {WEDDING_DATA.countdown.subheading}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative rounded-2xl sm:rounded-3xl py-7 px-4 text-center royal-maroon-surface royal-gold-frame"
            >
              <div className="font-serif-royal text-4xl sm:text-6xl font-bold gold-gradient-text tabular-nums leading-none">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="mt-3 font-display text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#F5E6B3]/90">
                {unit.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
