import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import {
  OrnamentalDivider,
  PeacockMotif,
  ElephantMotif,
  RoyalCrestEmblem,
} from '../RoyalOrnaments';
import { GoldenParticles, FloatingPetals } from '../AmbientEffects';

export function FinaleSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="finale"
      className="relative py-14 sm:py-24 royal-maroon-surface overflow-hidden text-center"
    >
      <GoldenParticles count={26} />
      <FloatingPetals count={14} />

      <div className="section-container relative z-10">
        {/* Royal Mandap Illustration Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95 }}
          className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden royal-gold-frame mb-12"
        >
          <img
            src="/images/royal-mandap.jpg"
            alt="Royal Indian Wedding Mandap with Flowers, Golden Lighting, Elephants and Peacocks"
            className="w-full h-[300px] sm:h-[440px] object-cover"
            loading="lazy"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(42,7,13,0.12) 0%, rgba(42,7,13,0.25) 60%, rgba(34,5,10,0.92) 100%)',
            }}
          />

          {/* Decorative flanking peacocks & elephants */}
          <div className="hidden sm:flex justify-between items-end absolute bottom-4 inset-x-6 pointer-events-none">
            <div className="flex items-end gap-2 opacity-90">
              <ElephantMotif className="w-20 h-16" />
              <PeacockMotif className="w-16 h-16" />
            </div>
            <div className="flex items-end gap-2 opacity-90">
              <PeacockMotif flip className="w-16 h-16" />
              <ElephantMotif flip className="w-20 h-16" />
            </div>
          </div>
        </motion.div>

        {/* Closing Blessing & Family Sign-off */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold gold-gradient-text leading-snug mb-3">
            &ldquo;Two Families, Two Hearts, One Beautiful Celebration.&rdquo;
          </h2>
          <p className="text-base sm:text-lg text-[#E9D9B8]/90 mb-4">
            Your presence will make our celebration more special.
          </p>

          <OrnamentalDivider light />

          <p className="font-serif-royal italic text-xl sm:text-2xl text-[#FFF9EF]/90 mt-4">
            With Love,
          </p>
          <p className="font-display text-xs sm:text-sm tracking-[0.28em] uppercase text-[#C5A15B] mt-2">
            The Families of
          </p>
          <p className="font-script text-[clamp(2.6rem,11vw,4.5rem)] gold-gradient-text mt-2 py-2">
            Shivaram &amp; Kajal.
          </p>

          {/* Golden Closing Crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="flex flex-col items-center mt-8 gap-5"
          >
            <RoyalCrestEmblem size={96} />

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-display text-[11px] tracking-[0.22em] uppercase transition-all hover:scale-105"
              style={{
                border: '1px solid rgba(212, 175, 55, 0.5)',
                color: '#F5E6B3',
                background: 'rgba(212, 175, 55, 0.08)',
              }}
            >
              <ArrowUp size={14} />
              <span>Return to Top</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
