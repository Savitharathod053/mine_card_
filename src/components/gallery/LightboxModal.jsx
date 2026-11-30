import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw, Share2, Check, ArrowLeft } from 'lucide-react';

export function LightboxModal({ photos, activeIndex, onClose, onNavigate }) {
  const [zoom, setZoom] = useState(1);
  const [copied, setCopied] = useState(false);
  const touchStartX = useRef(null);
  const pushedHistoryRef = useRef(false);

  const photo = activeIndex !== null ? photos[activeIndex] : null;

  // Create a proper browser history entry when opening the full-screen viewer
  useEffect(() => {
    if (photo && !pushedHistoryRef.current) {
      pushedHistoryRef.current = true;
      window.history.pushState({ skLightbox: true }, '');
    } else if (!photo) {
      pushedHistoryRef.current = false;
    }
  }, [photo]);

  useEffect(() => {
    if (!photo) return;
    const handlePopState = () => {
      pushedHistoryRef.current = false;
      onClose();
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [photo, onClose]);

  const handleClose = useCallback(() => {
    if (pushedHistoryRef.current && window.history.state?.skLightbox) {
      pushedHistoryRef.current = false;
      window.history.back();
      return;
    }
    onClose();
  }, [onClose]);

  const navigateTo = (nextIdx) => {
    setZoom(1);
    onNavigate(nextIdx);
  };

  useEffect(() => {
    if (!photo) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') {
        setZoom(1);
        onNavigate((activeIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setZoom(1);
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [photo, activeIndex, photos.length, onNavigate, handleClose]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || photos.length <= 1) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 48) {
      if (diff < 0) {
        navigateTo((activeIndex + 1) % photos.length);
      } else {
        navigateTo((activeIndex - 1 + photos.length) % photos.length);
      }
    }
    touchStartX.current = null;
  };

  const handleShare = async () => {
    if (!photo) return;
    const shareUrl = `${window.location.origin}${photo.url}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: photo.caption || 'Shivaram & Kajal Wedding Memory',
          text: photo.description || 'Our Beautiful Memories — Shivaram & Kajal',
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#160307]/95 backdrop-blur-md"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-[#D4AF37]/25">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleClose}
                aria-label="Back to gallery"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-display tracking-[0.14em] uppercase bg-[#4A0E17] border border-[#D4AF37]/60 text-[#F5E6B3] hover:scale-105 transition-transform"
              >
                <ArrowLeft size={14} />
                <span>Back</span>
              </button>
              <span className="font-display text-xs tracking-[0.22em] uppercase text-[#F5E6B3]">
                {activeIndex + 1} / {photos.length}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
                aria-label="Zoom out"
                className="p-2 rounded-full text-[#F5E6B3] hover:bg-white/10 transition-colors"
              >
                <ZoomOut size={18} />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.75, Number((z + 0.35).toFixed(2))))}
                aria-label="Zoom in"
                className="p-2 rounded-full text-[#F5E6B3] hover:bg-white/10 transition-colors"
              >
                <ZoomIn size={18} />
              </button>
              {zoom > 1 && (
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="p-2 rounded-full text-[#F5E6B3] hover:bg-white/10 transition-colors"
                >
                  <RotateCcw size={17} />
                </button>
              )}
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share photograph"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-display tracking-[0.14em] uppercase border border-[#D4AF37]/45 text-[#F5E6B3] hover:bg-[#D4AF37]/15 transition-colors"
              >
                {copied ? <Check size={14} /> : <Share2 size={14} />}
                <span className="hidden sm:inline">{copied ? 'Copied' : 'Share'}</span>
              </button>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close lightbox"
                className="p-2 rounded-full bg-[#4A0E17] border border-[#D4AF37]/50 text-[#F5E6B3] hover:scale-105 transition-transform"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Main Image Stage */}
          <div className="relative flex-1 flex items-center justify-center overflow-hidden p-4 sm:p-8">
            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
                aria-label="Previous photograph"
                className="absolute left-3 sm:left-6 z-20 p-3 rounded-full bg-[#2A070D]/80 border border-[#D4AF37]/45 text-[#F5E6B3] hover:scale-105 transition-transform"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <motion.img
              key={photo.id}
              src={photo.url}
              alt={photo.caption || 'Wedding memory'}
              initial={{ opacity: 0.4, scale: 0.96 }}
              animate={{ opacity: 1, scale: zoom }}
              transition={{ duration: 0.3 }}
              onClick={() => setZoom((z) => (z === 1 ? 1.65 : 1))}
              className="max-h-[75vh] max-w-full rounded-xl object-contain shadow-2xl border border-[#D4AF37]/40 cursor-zoom-in select-none"
            />

            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                aria-label="Next photograph"
                className="absolute right-3 sm:right-6 z-20 p-3 rounded-full bg-[#2A070D]/80 border border-[#D4AF37]/45 text-[#F5E6B3] hover:scale-105 transition-transform"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>

          {/* Caption Footer */}
          {(photo.caption || photo.description) && (
            <div className="px-6 py-4 text-center border-t border-[#D4AF37]/20 bg-[#22050A]/85">
              {photo.caption && (
                <h4 className="font-serif-royal text-xl sm:text-2xl text-[#F5E6B3]">
                  {photo.caption}
                </h4>
              )}
              {photo.description && (
                <p className="text-sm text-[#FAF3E0]/80 mt-1 max-w-2xl mx-auto">
                  {photo.description}
                </p>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
