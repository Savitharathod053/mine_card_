import React, { useState, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, ArrowLeft } from 'lucide-react';
import { getUploadedPhotos } from '../../utils/uploadedPhotos';
import { OrnamentalDivider } from '../RoyalOrnaments';
import { LightboxModal } from '../gallery/LightboxModal';

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 90 : -90,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -90 : 90,
    opacity: 0,
  }),
};

export function MemoriesSection({ serverPhotos = [], showBackButton = false, onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartX = useRef(null);

  const basePhotos = useMemo(() => getUploadedPhotos(), []);

  const activePhotos = useMemo(() => {
    if (serverPhotos.length > 0) {
      return [...basePhotos, ...serverPhotos];
    }
    return basePhotos;
  }, [serverPhotos, basePhotos]);

  const total = activePhotos.length;
  const safeIndex = total > 0 ? currentIndex % total : 0;
  const currentPhoto = activePhotos[safeIndex];

  const goTo = useCallback(
    (nextIndex, dir) => {
      if (total <= 1) return;
      setDirection(dir);
      setCurrentIndex((nextIndex + total) % total);
    },
    [total]
  );

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || total <= 1) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 40) {
      if (diff < 0) {
        goTo(safeIndex + 1, 1);
      } else {
        goTo(safeIndex - 1, -1);
      }
    }
    touchStartX.current = null;
  };

  return (
    <section id="gallery" className="relative py-14 sm:py-20 parchment-surface overflow-hidden">
      <div className="section-container">
        {/* Top-Left Back to Website Button (always reachable, never overlaps photos) */}
        <div className="mb-6 flex items-center justify-start">
          <button
            type="button"
            onClick={() => {
              if (showBackButton && onBack) {
                onBack();
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            aria-label="Back to Website"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-display text-[11px] sm:text-xs tracking-[0.18em] uppercase bg-[#4B1024] text-[#FFF9EF] border border-[#C5A15B]/75 shadow-md hover:bg-[#300B19] hover:scale-[1.02] active:scale-95 transition-all"
          >
            <ArrowLeft size={15} />
            <span>Back to Website</span>
          </button>
        </div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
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

        {/* Horizontal One-by-One Centered Stage */}
        {currentPhoto && (
          <div className="relative max-w-4xl mx-auto">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex items-center justify-center rounded-3xl royal-maroon-surface royal-gold-frame px-12 sm:px-16 py-5 sm:py-7 overflow-hidden select-none"
            >
              {/* Left Navigation Arrow */}
              {total > 1 && (
                <button
                  type="button"
                  onClick={() => goTo(safeIndex - 1, -1)}
                  aria-label="Previous photograph"
                  className="absolute left-2.5 sm:left-4 z-20 p-2 sm:p-3 rounded-full border border-[#C5A15B]/70 bg-[#300B19]/85 text-[#E9D9B8] hover:bg-[#4B1024] hover:border-[#E9D9B8] transition-all shadow-lg"
                >
                  <ChevronLeft size={20} />
                </button>
              )}

              {/* Active Photograph (One at a Time, Centered, object-contain) */}
              <div className="relative w-full h-[280px] sm:h-[400px] md:h-[460px] flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentPhoto.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setLightboxIndex(safeIndex)}
                    className="relative max-h-full max-w-full flex items-center justify-center cursor-pointer group"
                  >
                    <img
                      src={currentPhoto.url}
                      alt={currentPhoto.alt || currentPhoto.caption || 'Wedding memory'}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      className="max-h-[275px] sm:max-h-[395px] md:max-h-[455px] w-auto max-w-full rounded-xl object-contain border border-[#C5A15B]/55 shadow-[0_18px_50px_rgba(0,0,0,0.55)]"
                    />
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#300B19]/85 text-[#E9D9B8] border border-[#C5A15B]/60 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <Expand size={14} />
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Navigation Arrow */}
              {total > 1 && (
                <button
                  type="button"
                  onClick={() => goTo(safeIndex + 1, 1)}
                  aria-label="Next photograph"
                  className="absolute right-2.5 sm:right-4 z-20 p-2 sm:p-3 rounded-full border border-[#C5A15B]/70 bg-[#300B19]/85 text-[#E9D9B8] hover:bg-[#4B1024] hover:border-[#E9D9B8] transition-all shadow-lg"
                >
                  <ChevronRight size={20} />
                </button>
              )}
            </div>

            {/* Photo Counter */}
            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="font-display text-xs tracking-[0.26em] uppercase text-[#4B1024] font-semibold">
                {safeIndex + 1} / {total}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox */}
      <LightboxModal
        photos={activePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => {
          setLightboxIndex(nextIdx);
          setCurrentIndex(nextIdx);
        }}
      />
    </section>
  );
}
