import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../../data/weddingData';
import { OrnamentalDivider, CornerFiligree, PeacockMotif } from '../RoyalOrnaments';

export function CoupleIntroSection() {
  return (
    <section
      id="couple"
      className="relative py-14 sm:py-24 parchment-surface overflow-hidden"
    >
      {/* Subtle side peacock ornaments */}
      <div className="hidden lg:block absolute top-14 left-8 opacity-45 pointer-events-none">
        <PeacockMotif />
      </div>
      <div className="hidden lg:block absolute top-14 right-8 opacity-45 pointer-events-none">
        <PeacockMotif flip />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="font-display text-xs sm:text-sm tracking-[0.3em] uppercase text-[#4B1024] mb-3">
            Royal Couple Introduction
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold text-[#300B19] leading-tight">
            {WEDDING_DATA.coupleIntro.heading}
          </h2>
          <OrnamentalDivider />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Couple Portrait in Royal Arch */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-center"
          >
            <div
              className="relative w-full max-w-md p-2.5 sm:p-4 rounded-t-[130px] sm:rounded-t-[180px] rounded-b-3xl shadow-2xl"
              style={{
                background: 'linear-gradient(145deg, #E9D9B8 0%, #C5A15B 50%, #8E6A28 100%)',
              }}
            >
              <div className="relative overflow-hidden rounded-t-[120px] sm:rounded-t-[168px] rounded-b-2xl bg-[#300B19] aspect-[2/3]">
                <img
                  src="/images/couple-photo.jpg"
                  alt="Shivaram and Kajal (Savitha)"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    boxShadow: 'inset 0 0 36px rgba(48, 11, 25, 0.32)',
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Couple Names & Blessing */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="lg:col-span-6 relative p-8 sm:p-11 rounded-3xl text-center"
            style={{
              background: 'rgba(255, 249, 239, 0.88)',
              border: '1px solid rgba(197, 161, 91, 0.55)',
              boxShadow: '0 24px 60px rgba(48, 11, 25, 0.1)',
            }}
          >
            <CornerFiligree position="top-left" color="#C5A15B" />
            <CornerFiligree position="top-right" color="#C5A15B" />
            <CornerFiligree position="bottom-left" color="#C5A15B" />
            <CornerFiligree position="bottom-right" color="#C5A15B" />

            <p className="font-display text-xs tracking-[0.26em] uppercase text-[#4B1024] mb-1">
              {WEDDING_DATA.groom.title}
            </p>
            <h3 className="font-script text-5xl sm:text-6xl text-[#300B19] leading-tight">
              {WEDDING_DATA.groom.name}
            </h3>

            <div className="my-3 flex items-center justify-center gap-4">
              <span className="h-[1px] w-14 bg-[#C5A15B]/70" />
              <span className="font-serif-royal italic text-3xl text-[#C5A15B]">&amp;</span>
              <span className="h-[1px] w-14 bg-[#C5A15B]/70" />
            </div>

            <p className="font-display text-xs tracking-[0.26em] uppercase text-[#4B1024] mb-1">
              {WEDDING_DATA.bride.title}
            </p>
            <h3 className="font-script text-5xl sm:text-6xl text-[#300B19] leading-tight">
              {WEDDING_DATA.bride.name}
            </h3>
            <p className="font-serif-royal italic text-xl text-[#5C3542] mt-1">
              ({WEDDING_DATA.bride.nickname})
            </p>

            <OrnamentalDivider className="my-6" />

            <p className="text-base sm:text-lg text-[#300B19]/85 leading-relaxed">
              {WEDDING_DATA.coupleIntro.description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
