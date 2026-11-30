import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { getUploadedPhotos } from '../../utils/uploadedPhotos';
import { OrnamentalDivider } from '../RoyalOrnaments';
import { LightboxModal } from '../gallery/LightboxModal';

export function MemoriesSection({ serverPhotos = [] }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const basePhotos = useMemo(() => getUploadedPhotos(), []);

  const activePhotos = useMemo(() => {
    if (serverPhotos.length > 0) {
      return [...basePhotos, ...serverPhotos];
    }
    return basePhotos;
  }, [serverPhotos, basePhotos]);

  return (
    <section id="gallery" className="relative py-14 sm:py-18 parchment-surface overflow-hidden">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <p className="font-display text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#4B1024] mb-2">
            Royal Wedding Gallery
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold text-[#300B19]">
            Our Beautiful Memories
          </h2>
          <OrnamentalDivider className="my-2" />
          <p className="font-serif-royal italic text-base sm:text-lg text-[#5C3542]">
            Every picture tells a story of our journey together.
          </p>
        </motion.div>

        {/* Compact Masonry Photo Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
          {activePhotos.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min((idx % 6) * 0.06, 0.3) }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative break-inside-avoid rounded-2xl overflow-hidden cursor-pointer border border-[#C5A15B]/60 bg-[#300B19] shadow-lg hover:shadow-2xl transition-all"
            >
              <img
                src={photo.url}
                alt={photo.alt || photo.caption || 'Wedding memory'}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute top-3 right-3 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#300B19]/85 text-[#E9D9B8] border border-[#C5A15B]/60">
                  <Expand size={14} />
                </span>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>

      <LightboxModal
        photos={activePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
