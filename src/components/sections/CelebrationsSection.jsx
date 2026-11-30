import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';
import { OrnamentalDivider, EventIllustration, CornerFiligree } from '../RoyalOrnaments';
import { GoldenParticles } from '../AmbientEffects';

export function CelebrationsSection({ events = WEDDING_DATA.events }) {
  return (
    <section
      id="celebrations"
      className="relative py-14 sm:py-24 royal-maroon-surface overflow-hidden"
    >
      <GoldenParticles count={18} />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="font-display text-xs sm:text-sm tracking-[0.3em] uppercase text-[#E8C97A] mb-3">
            Sacred Ceremonies
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold gold-gradient-text leading-tight">
            Wedding Celebrations
          </h2>
          <OrnamentalDivider light />
          <p className="text-sm sm:text-base text-[#FAF3E0]/80">
            Four auspicious chapters of joy, tradition, and togetherness
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9">
          {events.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative rounded-3xl p-7 sm:p-9 parchment-surface shadow-2xl transition-shadow"
              style={{
                border: '1.5px solid rgba(212, 175, 55, 0.65)',
              }}
            >
              <CornerFiligree position="top-left" color="#B68920" />
              <CornerFiligree position="top-right" color="#B68920" />
              <CornerFiligree position="bottom-left" color="#B68920" />
              <CornerFiligree position="bottom-right" color="#B68920" />

              <div className="flex flex-col items-center text-center">
                <div className="mb-4">
                  <EventIllustration type={event.id} />
                </div>

                <span className="font-display text-[11px] tracking-[0.26em] uppercase text-[#8C2333] mb-1">
                  {event.sanskritTag}
                </span>

                <h3 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-[#3A0B12] mb-3">
                  {event.name}
                </h3>

                <p className="text-sm sm:text-base text-[#4D2C30] leading-relaxed mb-6 max-w-md">
                  {event.description}
                </p>

                <div className="w-full pt-5 border-t border-[#D4AF37]/35 space-y-2.5 text-sm text-[#4A0E17]">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar size={15} className="text-[#B68920] shrink-0" />
                    <span className="font-medium">{event.date}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Clock size={15} className="text-[#B68920] shrink-0" />
                    <span>{event.time}</span>
                  </div>
                  {Array.isArray(event.locations) && event.locations.length > 0 ? (
                    <div className="space-y-1.5 pt-1">
                      {event.locations.map((loc) => (
                        <div key={loc.label} className="flex items-start justify-center gap-2">
                          <MapPin size={15} className="text-[#B68920] shrink-0 mt-0.5" />
                          <span>
                            <strong className="font-semibold">{loc.label}:</strong> {loc.address}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <MapPin size={15} className="text-[#B68920] shrink-0" />
                      <span>{event.venue}</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
