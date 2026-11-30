import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Lock } from 'lucide-react';

const NAV_PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'stage', label: 'Stage Reveal' },
  { id: 'celebrations', label: 'Celebrations' },
  { id: 'venue', label: 'Venue' },
];

export function Navbar({ activePage, onNavigate, onOpenAdmin }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (pageId) => {
    setMobileOpen(false);
    onNavigate(pageId);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#300B19]/92 backdrop-blur-md border-b border-[#C5A15B]/30 py-3 shadow-[0_10px_35px_rgba(16,3,8,0.45)]'
            : 'bg-gradient-to-b from-[#1C050E]/85 via-[#300B19]/45 to-transparent py-4'
        }`}
      >
        <div className="section-container flex items-center justify-between gap-4">
          {/* Brand / Sita Monogram */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex items-center gap-2.5 sm:gap-3 group text-left min-w-0"
          >
            <span className="flex items-center justify-center px-2.5 sm:px-3 h-8 sm:h-9 shrink-0 rounded-full border border-[#C5A15B]/70 bg-[#4B1024]/70 font-serif-royal text-xs sm:text-sm font-semibold text-[#E9D9B8] tracking-wider group-hover:scale-105 transition-transform">
              Sita
            </span>
            <span className="font-script text-xl sm:text-3xl gold-gradient-text leading-none truncate">
              Shivaram &amp; Kajal
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Main wedding navigation" className="hidden xl:flex items-center gap-5">
            {NAV_PAGES.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`relative py-1.5 font-display text-[11px] tracking-[0.2em] uppercase transition-colors ${
                    isActive ? 'text-[#E9D9B8]' : 'text-[#FFF9EF]/75 hover:text-[#E9D9B8]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Admin + Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label="Open Admin Dashboard"
              title="Admin Dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-display text-[10px] tracking-[0.18em] uppercase border border-[#C5A15B]/45 text-[#E9D9B8] hover:bg-[#C5A15B]/15 transition-colors"
            >
              <Lock size={12} />
              <span>Admin</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden p-2 rounded-full border border-[#C5A15B]/45 bg-[#300B19]/80 text-[#E9D9B8]"
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 pt-24 pb-10 px-6 bg-[#240611]/97 backdrop-blur-lg xl:hidden overflow-y-auto flex flex-col justify-between"
          >
            <nav aria-label="Mobile wedding navigation" className="flex flex-col gap-2">
              {NAV_PAGES.map((item, idx) => {
                const isActive = activePage === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => handleSelect(item.id)}
                    className={`w-full text-left px-5 py-3.5 rounded-2xl font-display text-xs tracking-[0.24em] uppercase transition-all ${
                      isActive
                        ? 'bg-[#4B1024] text-[#E9D9B8] border border-[#C5A15B]/60'
                        : 'text-[#FFF9EF]/85 hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
            </nav>

            <div className="pt-6 border-t border-[#C5A15B]/25 flex items-center justify-between">
              <span className="font-display text-[11px] tracking-[0.22em] uppercase text-[#C5A15B]">
                11 December 2026
              </span>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmin();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-display text-[11px] tracking-[0.18em] uppercase border border-[#C5A15B]/50 text-[#E9D9B8]"
              >
                <Lock size={13} />
                <span>Admin</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
