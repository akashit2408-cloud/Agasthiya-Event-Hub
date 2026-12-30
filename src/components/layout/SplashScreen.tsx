"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";

interface SplashScreenProps {
  onComplete?: () => void;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Harmonic symmetric heights (0..1) for GPU scaleY bars
const WAVE_BARS = [0.32, 0.58, 0.85, 0.62, 1.0, 0.62, 0.85, 0.58, 0.32];

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    const timer = setTimeout(finish, 2350);
    return () => clearTimeout(timer);
  }, [finish]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#050914] overflow-hidden flex flex-col items-center justify-center select-none"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45, ease: EASE_SMOOTH }}
    >
      {/* Subtle studio grid */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.8) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Ambient GPU radial glows (transform + opacity only) */}
      <motion.div
        className="absolute w-[340px] h-[340px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.28) 0%, rgba(79,70,229,0.10) 45%, transparent 72%)",
        }}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: [0.4, 1.15, 1], opacity: [0, 1, 0.85] }}
        transition={{ duration: 1.4, ease: EASE_EXPO }}
      />

      {/* Centerpiece */}
      <div className="relative flex flex-col items-center justify-center px-6">
        {/* Orbital rings + GPU harmonic bars */}
        <div className="relative w-32 h-32 flex items-center justify-center mb-8">
          {/* Outer rotating arc */}
          <motion.div
            className="absolute inset-0 rounded-full border border-blue-400/20 border-t-blue-400/70"
            initial={{ scale: 0.5, opacity: 0, rotate: -90 }}
            animate={{ scale: 1, opacity: 1, rotate: 90 }}
            transition={{ duration: 1.6, ease: EASE_EXPO }}
          />

          {/* Inner counter-rotating ring */}
          <motion.div
            className="absolute inset-3.5 rounded-full border border-indigo-400/20 border-b-sky-300/70"
            initial={{ scale: 0.6, opacity: 0, rotate: 60 }}
            animate={{ scale: 1, opacity: 1, rotate: -60 }}
            transition={{ duration: 1.4, delay: 0.08, ease: EASE_EXPO }}
          />

          {/* Soft inner halo */}
          <motion.div
            className="absolute inset-6 rounded-full bg-blue-500/10"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.1, 1], opacity: [0, 0.9, 0.6] }}
            transition={{ duration: 1.0, delay: 0.1, ease: EASE_EXPO }}
          />

          {/* GPU-only scaleY harmonic bars */}
          <div className="relative z-10 flex items-center justify-center gap-[5px] h-11">
            {WAVE_BARS.map((amp, idx) => (
              <motion.span
                key={idx}
                className="w-[3px] h-10 rounded-full bg-gradient-to-t from-blue-600 via-sky-400 to-cyan-200 origin-center will-change-transform"
                initial={{ scaleY: 0.12, opacity: 0 }}
                animate={{
                  scaleY: [0.12, amp, amp * 0.45, amp * 0.85],
                  opacity: [0, 1, 0.95, 1],
                }}
                transition={{
                  duration: 1.45,
                  delay: 0.15 + Math.abs(idx - 4) * 0.055,
                  ease: EASE_EXPO,
                }}
              />
            ))}
          </div>
        </div>

        {/* Masked Kinetic Title */}
        <div className="relative overflow-hidden py-1">
          <motion.h1
            className="text-[28px] font-black tracking-[0.26em] text-white pl-[0.26em] will-change-transform"
            initial={{ y: "110%", opacity: 0, scale: 1.06 }}
            animate={{ y: "0%", opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.32, ease: EASE_EXPO }}
          >
            AGASTHIYA
          </motion.h1>

          {/* Light shimmer sweep across text */}
          <motion.div
            className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none"
            initial={{ x: "-120%" }}
            animate={{ x: "320%" }}
            transition={{ duration: 0.9, delay: 0.95, ease: EASE_SMOOTH }}
          />
        </div>

        {/* Horizon accent line */}
        <motion.div
          className="h-[1.5px] w-44 bg-gradient-to-r from-transparent via-sky-400/90 to-transparent my-3 origin-center will-change-transform"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.5, ease: EASE_EXPO }}
        />

        {/* Subtitle */}
        <div className="overflow-hidden">
          <motion.p
            className="text-[11px] font-bold tracking-[0.42em] text-sky-200/80 uppercase pl-[0.42em] will-change-transform"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.62, ease: EASE_EXPO }}
          >
            Event Hub
          </motion.p>
        </div>
      </div>

      {/* Minimal bottom progress indicator */}
      <div className="absolute bottom-12 w-28 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full w-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-200 origin-left will-change-transform"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2.15, ease: EASE_SMOOTH }}
        />
      </div>

      <motion.button
        type="button"
        onClick={finish}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.3 }}
        className="absolute bottom-7 right-6 px-3.5 py-1.5 rounded-full bg-white/10 text-white/70 text-[11px] font-semibold tracking-wide hover:bg-white/20 active:scale-95 transition-all"
      >
        Skip
      </motion.button>
    </motion.div>
  );
}
