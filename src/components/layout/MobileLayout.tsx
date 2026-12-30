"use client";

import React, { useState, useEffect, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import BottomNav from "./BottomNav";
import SplashScreen from "./SplashScreen";

export default function MobileLayout({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("hasSeenSplash", "true");
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!sessionStorage.getItem("hasSeenSplash")) {
      setShowSplash(true);
    }

    const auth = localStorage.getItem("isAuthenticated") === "true";
    setIsAuthenticated(auth);
    setIsCheckingAuth(false);

    if (!auth && pathname !== "/login") {
      router.replace("/login");
    } else if (auth && pathname === "/login") {
      router.replace("/");
    }
  }, [pathname, router]);

  useEffect(() => {
    if (!showSplash) return;

    const timer = setTimeout(() => {
      handleSplashComplete();
    }, 2800);
    return () => clearTimeout(timer);
  }, [showSplash, handleSplashComplete]);

  const isAuthPage = pathname === "/login";
  const isTopLevelPage = ["/", "/events", "/setups", "/staff", "/more"].includes(pathname);
  const showBottomNav = isTopLevelPage && !isAuthPage;

  if (isCheckingAuth || (!isAuthenticated && !isAuthPage)) {
    return (
      <div className="mobile-container flex flex-col min-h-screen bg-[#050914]">
        <AnimatePresence>
          {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="mobile-container flex flex-col min-h-screen bg-white">
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>
      <main className={`flex-1 ${showBottomNav ? "pb-20" : ""}`}>
        {children}
      </main>
      {showBottomNav && <BottomNav />}
    </div>
  );
}
