"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LogOut, Home, Settings } from "lucide-react";

const Navbar = () => {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.clear();
    document.cookie.split(";").forEach((c) => {
      document.cookie = c
        .replace(/^ +/, "")
        .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
    });
    router.push("/login");
  };

  const handleHome = () => {
    router.push("/dashboard");
  };

  const handleSettings = () => {
    router.push("/settings");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border-void bg-void-deep/80 backdrop-blur-xl">
      <div className="flex justify-between items-center px-4 sm:px-6 lg:px-8 py-3">
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={handleHome}
        >
          <Image
            src="/logo.svg"
            alt="CodeArena"
            width={120}
            height={30}
            className="sm:w-[140px] sm:h-[35px] transition-opacity group-hover:opacity-80"
            priority
          />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={handleHome}
            className="flex items-center gap-1.5 px-3 py-2 rounded-pill bg-surface hover:bg-surface-hover border border-transparent hover:border-border-void transition-all duration-200"
          >
            <Home size={16} className="text-text-secondary" />
            <span className="hidden sm:inline text-text-secondary text-xs font-mono uppercase tracking-wide">
              Home
            </span>
          </button>

          <button
            onClick={handleSettings}
            className="flex items-center gap-1.5 px-3 py-2 rounded-pill bg-surface hover:bg-surface-hover border border-transparent hover:border-border-void transition-all duration-200"
          >
            <Settings size={16} className="text-text-secondary" />
            <span className="hidden sm:inline text-text-secondary text-xs font-mono uppercase tracking-wide">
              Settings
            </span>
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-2 rounded-pill bg-coral/10 hover:bg-coral/20 border border-coral/20 hover:border-coral/40 text-coral transition-all duration-200"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline text-xs font-mono uppercase tracking-wide">
              Logout
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
