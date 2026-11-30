import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_DATA } from './data/weddingData';
import { PagePreloader } from './components/AmbientEffects';
import { MusicPlayer } from './components/MusicPlayer';
import { Navbar } from './components/Navbar';
import { WelcomeSection } from './components/sections/WelcomeSection';
import { CoupleIntroSection } from './components/sections/CoupleIntroSection';
import { OurStoryPage } from './components/pages/OurStoryPage';
import { MemoriesSection } from './components/sections/MemoriesSection';
import { RoyalPalaceSection } from './components/sections/RoyalPalaceSection';
import { CelebrationsSection } from './components/sections/CelebrationsSection';
import { CountdownSection } from './components/sections/CountdownSection';
import { VenueSection } from './components/sections/VenueSection';
import { FinaleSection } from './components/sections/FinaleSection';
import { AdminDashboardModal } from './components/gallery/AdminDashboardModal';

const ADMIN_TOKEN_KEY = 'sk_royal_admin_token';
const VALID_PAGE_IDS = new Set([
  'home',
  'story',
  'gallery',
  'stage',
  'celebrations',
  'venue',
]);

function getPageFromHash() {
  const hash = window.location.hash.replace('#', '').trim();
  return VALID_PAGE_IDS.has(hash) ? hash : 'home';
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasEntered, setHasEntered] = useState(() => getPageFromHash() !== 'home');
  const [activePage, setActivePage] = useState(() => getPageFromHash());
  const [musicAutoStart, setMusicAutoStart] = useState(false);
  const previousPageRef = useRef('home');
  const previousScrollRef = useRef(0);

  const [serverCategories, setServerCategories] = useState([]);
  const [serverPhotos, setServerPhotos] = useState([]);
  const [events, setEvents] = useState(WEDDING_DATA.events);

  const [adminOpen, setAdminOpen] = useState(false);
  const [adminToken, setAdminToken] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  const refreshGalleryAndContent = useCallback(async () => {
    try {
      const [galRes, contentRes] = await Promise.all([
        fetch('/api/gallery').catch(() => null),
        fetch('/api/content').catch(() => null),
      ]);
      if (galRes && galRes.ok) {
        const gData = await galRes.json();
        if (Array.isArray(gData.categories)) setServerCategories(gData.categories);
        if (Array.isArray(gData.photos)) setServerPhotos(gData.photos);
      }
      if (contentRes && contentRes.ok) {
        const cData = await contentRes.json();
        if (Array.isArray(cData.events) && cData.events.length > 0) {
          setEvents(cData.events);
        }
      }
    } catch {
      // Fallback gracefully to bundled assets & defaults
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    Promise.all([
      fetch('/api/gallery').catch(() => null),
      fetch('/api/content').catch(() => null),
    ]).then(async ([galRes, contentRes]) => {
      if (ignore) return;
      if (galRes && galRes.ok) {
        const gData = await galRes.json().catch(() => null);
        if (gData && !ignore) {
          if (Array.isArray(gData.categories)) setServerCategories(gData.categories);
          if (Array.isArray(gData.photos)) setServerPhotos(gData.photos);
        }
      }
      if (contentRes && contentRes.ok) {
        const cData = await contentRes.json().catch(() => null);
        if (cData && !ignore && Array.isArray(cData.events) && cData.events.length > 0) {
          setEvents(cData.events);
        }
      }
    });
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    const syncFromLocation = () => {
      // If a lightbox state just popped, let LightboxModal handle closing itself
      if (window.history.state?.skLightbox) return;
      const next = getPageFromHash();
      setActivePage(next);
      if (next !== 'home') setHasEntered(true);
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const handleNavigate = (pageId) => {
    if (pageId !== activePage) {
      previousPageRef.current = activePage;
      previousScrollRef.current = window.scrollY || 0;
    }
    setHasEntered(true);
    setActivePage(pageId);
    window.history.pushState({ skPage: pageId }, '', `#${pageId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromGallery = () => {
    const targetPage = previousPageRef.current || 'home';
    const savedScroll = previousScrollRef.current || 0;
    if (activePage === 'gallery' && window.history.state?.skPage === 'gallery' && window.history.length > 1) {
      window.history.back();
      setTimeout(() => {
        window.scrollTo({ top: savedScroll, behavior: 'smooth' });
      }, 120);
      return;
    }
    setActivePage(targetPage);
    window.history.pushState({ skPage: targetPage }, '', `#${targetPage}`);
    setTimeout(() => {
      window.scrollTo({ top: savedScroll, behavior: 'smooth' });
    }, 80);
  };

  const handleEnterCelebration = () => {
    setHasEntered(true);
    setMusicAutoStart(true);
    setActivePage('home');
    window.history.replaceState(null, '', '#home');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleLoginSuccess = (token) => {
    setAdminToken(token);
    try {
      sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    } catch {
      // Ignore
    }
  };

  const handleLogout = () => {
    setAdminToken('');
    try {
      sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    } catch {
      // Ignore
    }
  };

  const handleSaveEvents = async (updatedEvents) => {
    const res = await fetch('/api/admin/content', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ events: updatedEvents }),
    });
    if (res.ok) {
      setEvents(updatedEvents);
    }
  };

  const renderDedicatedPage = () => {
    switch (activePage) {
      case 'story':
        return (
          <>
            <div className="pt-16" />
            <CoupleIntroSection />
            <OurStoryPage />
          </>
        );
      case 'gallery':
        return (
          <>
            <div className="pt-16" />
            <MemoriesSection
              serverCategories={serverCategories}
              serverPhotos={serverPhotos}
              showBackButton
              onBack={handleBackFromGallery}
            />
          </>
        );
      case 'stage':
        return (
          <>
            <div className="pt-16" />
            <RoyalPalaceSection />
          </>
        );
      case 'celebrations':
        return (
          <>
            <div className="pt-16" />
            <CelebrationsSection events={events} />
            <CountdownSection />
          </>
        );
      case 'venue':
        return (
          <>
            <div className="pt-16" />
            <VenueSection />
          </>
        );
      case 'home':
      default:
        return (
          <>
            <CoupleIntroSection />
            <OurStoryPage />
            <MemoriesSection
              serverCategories={serverCategories}
              serverPhotos={serverPhotos}
              onBack={handleBackFromGallery}
            />
            <RoyalPalaceSection />
            <CelebrationsSection events={events} />
            <CountdownSection />
            <VenueSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#300B19] text-[#FFF9EF]">
      <PagePreloader visible={isLoading} />

      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <WelcomeSection key="welcome" onEnterCelebration={handleEnterCelebration} />
        ) : (
          <motion.div
            key="experience-shell"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <Navbar
              activePage={activePage}
              onNavigate={handleNavigate}
              onOpenAdmin={() => setAdminOpen(true)}
            />

            <AnimatePresence mode="wait">
              <motion.main
                key={activePage}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                {renderDedicatedPage()}
                <FinaleSection />
              </motion.main>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <AdminDashboardModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        categories={serverCategories}
        photos={serverPhotos}
        events={events}
        token={adminToken}
        onLoginSuccess={handleLoginSuccess}
        onLogout={handleLogout}
        onRefreshGallery={refreshGalleryAndContent}
        onSaveEvents={handleSaveEvents}
      />

      {activePage !== 'stage' && <MusicPlayer shouldAutoStart={musicAutoStart} />}
    </div>
  );
}
