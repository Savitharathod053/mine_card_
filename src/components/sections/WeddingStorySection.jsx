import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../../data/weddingData';
import { OrnamentalDivider, CornerFiligree, PeacockMotif } from '../RoyalOrnaments';

export function WeddingStorySection() {
  return (
    <section
      id="our-story"
      className="relative py-20 sm:py-28 parchment-surface overflow-hidden"
    >
      <div className="section-container relative z-10 perspective-stage">
        <motion.div
          initial={{ opacity: 0, rotateX: 10, y: 36, scale: 0.96 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-3xl mx-auto px-7 py-12 sm:px-14 sm:py-16 rounded-3xl text-center preserve-3d"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.12), transparent 65%), linear-gradient(180deg, #FFFDF7 0%, #F7EAD2 100%)',
            border: '1.5px solid rgba(182, 137, 32, 0.55)',
            boxShadow: '0 25px 70px rgba(74, 14, 23, 0.12), inset 0 0 0 6px rgba(212, 175, 55, 0.12)',
          }}
        >
          <CornerFiligree position="top-left" color="#B68920" />
          <CornerFiligree position="top-right" color="#B68920" />
          <CornerFiligree position="bottom-left" color="#B68920" />
          <CornerFiligree position="bottom-right" color="#B68920" />

          <div className="flex justify-center mb-3 opacity-85">
            <PeacockMotif className="w-16 h-16" />
          </div>

          <p className="font-display text-xs sm:text-sm tracking-[0.3em] uppercase text-[#8C2333] mb-2">
            Our Wedding Story
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold text-[#3A0B12] leading-tight">
            {WEDDING_DATA.story.heading}
          </h2>

          <OrnamentalDivider />

          <div className="space-y-5 mt-6 text-base sm:text-lg text-[#4B2B2F] leading-relaxed">
            {WEDDING_DATA.story.paragraphs.map((para, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.1 * index }}
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#D4AF37]/35">
            <p className="font-script text-3xl sm:text-4xl text-[#6B1422]">
              {WEDDING_DATA.groom.name} &amp; {WEDDING_DATA.bride.name}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
