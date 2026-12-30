"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface SplashScreenProps {
  onComplete?: () => void;
}

const WAVE_DELAYS = [0, 70, 140, 210, 140, 70, 0];

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    setTimeout(() => {
      onComplete?.();
    }, 320);
  }, [onComplete]);

  useEffect(() => {
    const timer = setTimeout(finish, 1850);
    return () => clearTimeout(timer);
  }, [finish]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#050914] overflow-hidden flex flex-col items-center justify-center select-none transition-all duration-300 ease-out ${
        exiting ? "opacity-0 scale-[1.02] pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      <style jsx>{`
        @keyframes splashGlow {
          0% {
            opacity: 0;
            transform: scale(0.7);
          }
          100% {
            opacity: 0.75;
            transform: scale(1);
          }
        }
        @keyframes splashRing {
          0% {
            opacity: 0;
            transform: scale(0.65) rotate(-45deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(45deg);
          }
        }
        @keyframes splashBar {
          0% {
            opacity: 0;
            transform: scaleY(0.2);
          }
          45% {
            opacity: 1;
            transform: scaleY(1);
          }
          100% {
            opacity: 1;
            transform: scaleY(0.55);
          }
        }
        @keyframes splashReveal {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes splashLine {
          0% {
            opacity: 0;
            transform: scaleX(0);
          }
          100% {
            opacity: 1;
            transform: scaleX(1);
          }
        }
        @keyframes splashProgress {
          0% {
            transform: scaleX(0);
          }
          100% {
            transform: scaleX(1);
          }
        }
      `}</style>

      {/* Lightweight GPU glow */}
      <div
        className="absolute w-72 h-72 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(37,99,235,0.28) 0%, transparent 70%)",
          animation: "splashGlow 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        }}
      />

      {/* Centerpiece */}
      <div className="relative flex flex-col items-center justify-center px-6">
        <div className="relative w-28 h-28 flex items-center justify-center mb-7">
          <div
            className="absolute inset-0 rounded-full border border-blue-400/25 border-t-sky-300/80"
            style={{
              animation: "splashRing 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
            }}
          />

          <div className="relative z-10 flex items-center justify-center gap-1.5 h-10">
            {WAVE_DELAYS.map((delayMs, idx) => (
              <span
                key={idx}
                className="w-[3px] h-9 rounded-full bg-gradient-to-t from-blue-500 via-sky-400 to-cyan-200 origin-center"
                style={{
                  opacity: 0,
                  animation: `splashBar 1.1s cubic-bezier(0.16, 1, 0.3, 1) ${120 + delayMs}ms forwards`,
                }}
              />
            ))}
          </div>
        </div>

        <h1
          className="text-[26px] font-black tracking-[0.26em] text-white pl-[0.26em]"
          style={{
            opacity: 0,
            animation: "splashReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards",
          }}
        >
          AGASTHIYA
        </h1>

        <div
          className="h-[1.5px] w-40 bg-gradient-to-r from-transparent via-sky-400 to-transparent my-3 origin-center"
          style={{
            opacity: 0,
            animation: "splashLine 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.35s forwards",
          }}
        />

        <p
          className="text-[11px] font-bold tracking-[0.4em] text-sky-200/85 uppercase pl-[0.4em]"
          style={{
            opacity: 0,
            animation: "splashReveal 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.45s forwards",
          }}
        >
          Event Hub
        </p>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-12 w-28 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full w-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-200 origin-left"
          style={{
            animation: "splashProgress 1.85s cubic-bezier(0.22, 1, 0.36, 1) forwards",
          }}
        />
      </div>

      <button
        type="button"
        onClick={finish}
        className="absolute bottom-7 right-6 px-3.5 py-1.5 rounded-full bg-white/10 text-white/75 text-[11px] font-semibold tracking-wide active:scale-95 transition-transform"
      >
        Skip
      </button>
    </div>
  );
}
