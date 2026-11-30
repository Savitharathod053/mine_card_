import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SEGMENT_START = 4; // 0:04
const SEGMENT_END = 72;  // 1:12

/**
 * Plays "Kalyanam Vaibhogam" from `/audio/kalyanam-vaibhogam.mp3`
 * looping cleanly between 0:04 (4s) and 1:12 (72s), with Web Audio fallback.
 */
const KALYANAM_VAIBHOGAM_MELODY = [
  // "Kal-ya-na Vai-bho-ga-me"
  { freq: 329.63, dur: 0.45 }, // Ga (E4)
  { freq: 329.63, dur: 0.45 }, // Ga
  { freq: 349.23, dur: 0.45 }, // Ma (F4)
  { freq: 392.0, dur: 0.65 },  // Pa (G4)
  { freq: 440.0, dur: 0.55 },  // Dha (A4)
  { freq: 392.0, dur: 0.45 },  // Pa
  { freq: 349.23, dur: 0.45 }, // Ma
  { freq: 329.63, dur: 0.55 }, // Ga
  { freq: 293.66, dur: 0.45 }, // Re (D4)
  { freq: 261.63, dur: 0.9 },  // Sa (C4)

  // "Sri Ra-ma Kal-ya-na Vai-bho-ga-me"
  { freq: 261.63, dur: 0.4 },  // Sa
  { freq: 293.66, dur: 0.4 },  // Re
  { freq: 329.63, dur: 0.45 }, // Ga
  { freq: 349.23, dur: 0.5 },  // Ma
  { freq: 392.0, dur: 0.6 },   // Pa
  { freq: 440.0, dur: 0.5 },   // Dha
  { freq: 493.88, dur: 0.5 },  // Ni (B4)
  { freq: 523.25, dur: 0.85 }, // Sa' (C5)

  // Descending grace phrase
  { freq: 493.88, dur: 0.45 }, // Ni
  { freq: 440.0, dur: 0.45 },  // Dha
  { freq: 392.0, dur: 0.55 },  // Pa
  { freq: 349.23, dur: 0.45 }, // Ma
  { freq: 329.63, dur: 0.55 }, // Ga
  { freq: 293.66, dur: 0.45 }, // Re
  { freq: 261.63, dur: 1.1 },  // Sa
];

export function MusicPlayer({ shouldAutoStart, onToggleChange, toggleRef }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const droneOscsRef = useRef([]);
  const hasAutoStartedRef = useRef(false);
  const audioElRef = useRef(null);
  const useExternalAudioRef = useRef(false);
  const activeRef = useRef(false);

  const stopAudio = useCallback(() => {
    activeRef.current = false;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.25);
    }
    setIsPlaying(false);
    onToggleChange?.(false);
  }, [onToggleChange]);

  const startSynth = useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1650;
      filter.connect(master);

      // Tanpura Sa - Pa - Sa drone (C3, G3, C4)
      const droneFreqs = [130.81, 196.0, 261.63];
      droneFreqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        oscGain.gain.value = idx === 0 ? 0.11 : 0.055;
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        droneOscsRef.current.push(osc);
      });

      ctxRef.current = ctx;
      masterGainRef.current = master;
    }

    if (ctxRef.current.state === 'suspended') {
      await ctxRef.current.resume();
    }

    const now = ctxRef.current.currentTime;
    masterGainRef.current.gain.cancelScheduledValues(now);
    masterGainRef.current.gain.setTargetAtTime(0.26, now, 0.5);

    activeRef.current = true;
    let step = 0;

    const scheduleNextNote = () => {
      if (!activeRef.current || !ctxRef.current) return;
      const ctx = ctxRef.current;
      const note = KALYANAM_VAIBHOGAM_MELODY[step % KALYANAM_VAIBHOGAM_MELODY.length];
      step += 1;

      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const env = ctx.createGain();

      // Warm veena/shehnai-inspired dual oscillator
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.freq, t);

      harmonic.type = 'sine';
      harmonic.frequency.setValueAtTime(note.freq * 2, t);

      const harmGain = ctx.createGain();
      harmGain.gain.value = 0.22;

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.14, t + 0.06);
      env.gain.exponentialRampToValueAtTime(0.0001, t + note.dur * 1.15);

      osc.connect(env);
      harmonic.connect(harmGain);
      harmGain.connect(env);
      env.connect(masterGainRef.current);

      osc.start(t);
      harmonic.start(t);
      osc.stop(t + note.dur * 1.2);
      harmonic.stop(t + note.dur * 1.2);

      timerRef.current = setTimeout(scheduleNextNote, note.dur * 1000);
    };

    if (!timerRef.current) {
      scheduleNextNote();
    }
  }, []);

  // Pre-check once on mount whether /audio/kalyanam-vaibhogam.mp3 exists and configure 0:04–1:12 loop
  useEffect(() => {
    let ignore = false;
    fetch('/audio/kalyanam-vaibhogam.mp3', { method: 'HEAD' })
      .then((res) => {
        if (ignore) return;
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.startsWith('audio/')) {
          const audio = new Audio('/audio/kalyanam-vaibhogam.mp3');
          audio.preload = 'auto';
          audio.volume = 0.6;

          const enforceSegment = () => {
            if (audio.currentTime < SEGMENT_START) {
              audio.currentTime = SEGMENT_START;
            } else if (audio.currentTime >= SEGMENT_END) {
              audio.currentTime = SEGMENT_START;
              if (!audio.paused) {
                audio.play().catch(() => {});
              }
            }
          };

          audio.addEventListener('loadedmetadata', () => {
            if (audio.currentTime < SEGMENT_START || audio.currentTime >= SEGMENT_END) {
              audio.currentTime = SEGMENT_START;
            }
          });
          audio.addEventListener('timeupdate', enforceSegment);

          audioElRef.current = audio;
          useExternalAudioRef.current = true;
        }
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, []);

  const startAudio = useCallback(async () => {
    try {
      if (useExternalAudioRef.current && audioElRef.current) {
        try {
          const audio = audioElRef.current;
          if (audio.currentTime < SEGMENT_START || audio.currentTime >= SEGMENT_END) {
            audio.currentTime = SEGMENT_START;
          }
          await audio.play();
        } catch {
          useExternalAudioRef.current = false;
          await startSynth();
        }
      } else {
        await startSynth();
      }

      setIsPlaying(true);
      onToggleChange?.(true);
    } catch {
      // Ignore audio errors if blocked by browser policy
    }
  }, [onToggleChange, startSynth]);

  useEffect(() => {
    if (shouldAutoStart && !hasAutoStartedRef.current) {
      hasAutoStartedRef.current = true;
      const timer = setTimeout(() => {
        startAudio();
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [shouldAutoStart, startAudio]);

  useEffect(() => {
    return () => {
      activeRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const handleToggle = useCallback(() => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  }, [isPlaying, stopAudio, startAudio]);

  useEffect(() => {
    if (toggleRef) {
      toggleRef.current = handleToggle;
    }
  }, [toggleRef, handleToggle]);

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      aria-label={isPlaying ? 'Mute Kalyanam Vaibhogam music' : 'Play Kalyanam Vaibhogam music'}
      title={isPlaying ? 'Mute: Kalyanam Vaibhogam' : 'Play: Kalyanam Vaibhogam'}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-2.5 rounded-full shadow-2xl backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
      style={{
        background: 'rgba(42, 7, 13, 0.88)',
        border: '1px solid rgba(212, 175, 55, 0.6)',
        color: '#F5E6B3',
      }}
    >
      <AnimatePresence mode="wait">
        {isPlaying ? (
          <motion.span
            key="on"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            className="flex items-center gap-2"
          >
            <Volume2 size={17} />
            <span className="font-display text-[11px] tracking-[0.16em] uppercase hidden sm:inline">
              Kalyanam Vaibhogam
            </span>
          </motion.span>
        ) : (
          <motion.span
            key="off"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            className="flex items-center gap-2"
          >
            <VolumeX size={17} />
            <span className="font-display text-[11px] tracking-[0.16em] uppercase hidden sm:inline">
              Music Off
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
