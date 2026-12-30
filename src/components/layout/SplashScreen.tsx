"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";

interface SplashScreenProps {
  onComplete?: () => void;
}

const BARS = [0.45, 0.85, 0.65, 1, 0.55, 0.9, 0.5];

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    const timer = setTimeout(finish, 2000);
    return () => clearTimeout(timer);
  }, [finish]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#060b18] overflow-hidden flex flex-col items-center justify-center select-none"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {/* Ambient radial glow */}
      <motion.div
        className="absolute w-80 h-80 rounded-full bg-blue-600/20 blur-[90px] pointer-events-none"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: [0.6, 1.15, 1], opacity: [0, 0.9, 0.7] }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        className="absolute w-56 h-56 rounded-full bg-indigo-500/20 blur-[70px] pointer-events-none"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: [0.5, 1.2, 1], opacity: [0, 0.8, 0.6] }}
        transition={{ duration: 1.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Kinetic geometric rings + soundwave bars */}
      <div className="relative flex flex-col items-center justify-center">
        <div className="relative w-28 h-28 flex items-center justify-center mb-7">
          <motion.div
            className="absolute inset-0 rounded-full border border-blue-400/25"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 1.15, 1], opacity: [0, 1, 0.4] }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="absolute inset-3 rounded-full border border-indigo-400/35"
            initial={{ scale: 0.5, opacity: 0, rotate: -45 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Animated equalizer bars */}
          <div className="flex items-center justify-center gap-1.5 h-10">
            {BARS.map((heightRatio, idx) => (
              <motion.span
                key={idx}
                className="w-1.5 rounded-full bg-gradient-to-t from-blue-500 via-sky-400 to-indigo-300"
                initial={{ height: 6, opacity: 0 }}
                animate={{
                  height: [6, Math.round(heightRatio * 38), Math.round(heightRatio * 20), Math.round(heightRatio * 34)],
                  opacity: 1,
                }}
                transition={{
                  duration: 1.3,
                  delay: 0.12 + idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            ))}
          </div>
        </div>

        {/* Kinetic typography */}
        <div className="overflow-hidden">
          <motion.h1
            className="text-[26px] font-black tracking-[0.22em] text-white pl-[0.22em]"
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            AGASTHIYA
          </motion.h1>
        </div>

        <motion.div
          className="h-[2px] w-36 bg-gradient-to-r from-transparent via-blue-400 to-transparent my-2.5"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />

        <div className="overflow-hidden">
          <motion.p
            className="text-[11px] font-bold tracking-[0.38em] text-blue-300/85 uppercase pl-[0.38em]"
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            Event Hub
          </motion.p>
        </div>
      </div>

      {/* Subtle loading progress line */}
      <div className="absolute bottom-14 w-32 h-0.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-sky-300 rounded-full"
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.75, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <button
        type="button"
        onClick={finish}
        className="absolute bottom-8 right-6 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white/70 text-xs font-semibold hover:bg-white/20 transition-colors"
      >
        Skip
      </button>
    </motion.div>
  );
}
