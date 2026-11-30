import React, { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { WEDDING_DATA } from '../../data/weddingData';
import { OrnamentalDivider } from '../RoyalOrnaments';

const EASE = [0.22, 1, 0.36, 1];

export function RoyalPalaceSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (isInView) {
      video.play().catch(() => {});
    }
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      id="palace-experience"
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center py-14 sm:py-24 overflow-hidden bg-[#18030A] text-[#FFF9EF]"
    >
      {/* Stage-Revealing Video as Full Slide Background (Silent, Uncropped) */}
      <video
        ref={videoRef}
        src="/video/stage-of-our-dreams.mp4"
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-contain md:object-cover object-center pointer-events-none select-none"
      />

      {/* Subtle Dark Scrim for Text Readability */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(24,3,10,0.58) 0%, rgba(24,3,10,0.32) 50%, rgba(24,3,10,0.62) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Sequential One-by-One Text Reveal Over the Video */}
      <div className="section-container relative z-10 text-center max-w-2xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.75, ease: EASE }}
          className="font-display text-xs sm:text-sm tracking-[0.32em] uppercase text-[#E9D9B8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] mb-3"
        >
          The Royal Palace Experience
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
          className="font-serif-royal text-3xl sm:text-5xl font-semibold gold-gradient-text leading-tight drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)]"
        >
          {WEDDING_DATA.palaceExperience.heading}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.25, duration: 0.6 }}
        >
          <OrnamentalDivider light />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.55, duration: 0.8, ease: EASE }}
          className="text-sm sm:text-base text-[#FFF9EF]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
        >
          {WEDDING_DATA.palaceExperience.subheading}
        </motion.p>
      </div>
    </section>
  );
}
