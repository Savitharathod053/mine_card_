import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { getUploadedPhotos } from '../../utils/uploadedPhotos';
import { OrnamentalDivider, CornerFiligree } from '../RoyalOrnaments';

const MILESTONES = [
  {
    step: '01',
    title: 'The Sacred Blessing',
    detail:
      'With the grace of elders and timeless family traditions, two families came together in warmth and reverence.',
  },
  {
    step: '02',
    title: 'Two Families United',
    detail:
      'A celebration of shared values, mutual respect, and the joyful anticipation of a lifelong bond.',
  },
  {
    step: '03',
    title: '11 December 2026',
    detail:
      'At S Gardens, Pargi — Shivaram & Kajal (Savitha) begin their forever beneath the royal wedding mandap.',
  },
];

export function OurStoryPage() {
  const photos = useMemo(() => getUploadedPhotos(), []);
  const leadPhoto = photos[0];
  const secondaryPhoto = photos[1] || photos[0];

  return (
    <section id="our-story" className="relative py-14 sm:py-24 parchment-surface overflow-hidden">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="font-display text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#4B1024] mb-3">
            Our Story
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold text-[#300B19] leading-tight tracking-wide">
            TWO HEARTS, ONE BEAUTIFUL JOURNEY.
          </h2>
          <OrnamentalDivider />
        </motion.div>

        {/* Editorial Photographic Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-6 relative"
          >
            {leadPhoto && (
              <div className="relative rounded-t-[130px] sm:rounded-t-[180px] rounded-b-3xl overflow-hidden border-2 border-[#C5A15B]/75 shadow-[0_28px_70px_rgba(48,11,25,0.18)] bg-[#300B19]">
                <img
                  src={leadPhoto.url}
                  alt={leadPhoto.alt}
                  loading="lazy"
                  className="w-full h-[310px] sm:h-[460px] object-cover"
                />
              </div>
            )}
            {secondaryPhoto && secondaryPhoto.id !== leadPhoto?.id && (
              <div className="hidden sm:block absolute -bottom-8 -right-4 w-44 h-56 rounded-2xl overflow-hidden border-2 border-[#FFF9EF] shadow-2xl">
                <img
                  src={secondaryPhoto.url}
                  alt={secondaryPhoto.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="lg:col-span-6 relative p-8 sm:p-12 rounded-3xl bg-[#FFF9EF]/85 border border-[#C5A15B]/55 shadow-xl"
          >
            <CornerFiligree position="top-left" color="#C5A15B" />
            <CornerFiligree position="top-right" color="#C5A15B" />
            <CornerFiligree position="bottom-left" color="#C5A15B" />
            <CornerFiligree position="bottom-right" color="#C5A15B" />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-script text-4xl sm:text-5xl text-[#4B1024] mb-4"
            >
              Shivaram &amp; Kajal (Savitha)
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-base sm:text-lg text-[#300B19]/85 leading-relaxed mb-5"
            >
              Bound by tradition and blessed by loved ones, our wedding marks the union of two
              families and the beginning of a shared life filled with grace, respect, and joy.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="text-base text-[#5C3542] leading-relaxed"
            >
              We warmly invite you to witness our sacred vows and celebrate this milestone with us
              on 11 December 2026 at S Gardens, Pargi.
            </motion.p>
          </motion.div>
        </div>

        {/* Luxury Editorial Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {MILESTONES.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: idx * 0.12 }}
              className="relative p-7 rounded-2xl bg-[#FFF9EF]/80 border border-[#C5A15B]/50 shadow-md"
            >
              <span className="font-display text-xs tracking-[0.28em] text-[#C5A15B] font-semibold">
                CHAPTER {item.step}
              </span>
              <h3 className="font-serif-royal text-2xl font-semibold text-[#300B19] mt-2 mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm text-[#5C3542] leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
