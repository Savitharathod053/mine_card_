import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';
import { OrnamentalDivider, CornerFiligree } from '../RoyalOrnaments';
import { GoldenParticles } from '../AmbientEffects';

export function VenueSection() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    WEDDING_DATA.venue.mapsQuery
  )}`;

  return (
    <section
      id="venue"
      className="relative py-14 sm:py-24 royal-maroon-surface overflow-hidden"
    >
      <GoldenParticles count={16} />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="font-display text-xs sm:text-sm tracking-[0.3em] uppercase text-[#E8C97A] mb-3">
            The Royal Destination
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold gold-gradient-text leading-tight">
            {WEDDING_DATA.venue.heading}
          </h2>
          <OrnamentalDivider light />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Venue Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-3xl overflow-hidden royal-gold-frame">
              <img
                src="/images/venue-palace.jpg"
                alt="S Gardens Royal Wedding Venue Illustration"
                className="w-full h-[300px] sm:h-[420px] object-cover"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, transparent 60%, rgba(34, 5, 10, 0.55) 100%)',
                }}
              />
            </div>
          </motion.div>

          {/* Venue Details Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="lg:col-span-5 relative rounded-3xl p-8 sm:p-10 text-center parchment-surface shadow-2xl"
            style={{
              border: '1.5px solid rgba(212, 175, 55, 0.65)',
            }}
          >
            <CornerFiligree position="top-left" color="#B68920" />
            <CornerFiligree position="top-right" color="#B68920" />
            <CornerFiligree position="bottom-left" color="#B68920" />
            <CornerFiligree position="bottom-right" color="#B68920" />

            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-5 bg-[#4A0E17] text-[#F5E6B3] shadow-lg">
              <MapPin size={26} />
            </div>

            <h3 className="font-serif-royal text-3xl sm:text-4xl font-semibold text-[#3A0B12] mb-3">
              {WEDDING_DATA.venue.name}
            </h3>

            <address className="not-italic text-base sm:text-lg text-[#4D2C30] space-y-1 mb-7">
              {WEDDING_DATA.venue.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="royal-btn"
            >
              <Navigation size={16} />
              <span>{WEDDING_DATA.venue.buttonText}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
