"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";

interface SplashScreenProps {
  onComplete?: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playbackRate = 1.5;
    video.play().catch((e) => {
      console.warn("Autoplay prevented:", e);
      finish();
    });
  }, [finish]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black overflow-hidden flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-contain pointer-events-none"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={finish}
        onError={finish}
      >
        <source src="/entrance_video.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={finish}
        className="absolute bottom-8 right-6 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white/80 text-xs font-semibold hover:bg-white/25 transition-colors"
      >
        Skip
      </button>
    </motion.div>
  );
}