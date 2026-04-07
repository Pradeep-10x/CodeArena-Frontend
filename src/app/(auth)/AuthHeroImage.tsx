"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

type RouteImages = {
  [key: string]: { src: string; alt: string; width: number; caption: string };
};

const routeImages: RouteImages = {
  "/login": {
    src: "/login.svg",
    alt: "login",
    width: 400,
    caption:
      "Continue your journey of coding excellence and unlock new challenges with every round!",
  },
  "/register": {
    src: "/register.svg",
    alt: "register",
    width: 330,
    caption:
      "Test your skills, challenge the best, and conquer new heights in the world of coding.",
  },
  "/forgot-password": {
    src: "/forgot-password.svg",
    alt: "forgot-password",
    width: 400,
    caption:
      "Forgot your password? Take a moment to reset and get back to conquering the coding arena!",
  },
  "/reset-password": {
    src: "/reset-password.svg",
    alt: "reset-password",
    width: 250,
    caption:
      "Continue your journey of coding excellence and unlock new challenges with every round!",
  },
  "/get-started": {
    src: "/get-started.svg",
    alt: "get-started",
    width: 350,
    caption:
      "Embark on the thrilling journey of competitive coding with CodeArena and rise to the challenge!",
  },
};

export function AuthHeroImage() {
  const pathname = usePathname();
  const validPathname = pathname as keyof typeof routeImages;
  const Info = routeImages[validPathname] || routeImages["/register"];

  return (
    <div className="relative w-1/2 lg:flex flex-col hidden overflow-hidden bg-void-deep">
      {/* Background layers */}
      <div className="absolute inset-0 bg-dot-grid opacity-30" />
      <div className="absolute inset-0 gradient-mesh" />
      
      {/* Decorative vertical line */}
      <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neon/20 to-transparent" />
      
      {/* Logo */}
      <Image
        src="/logo.svg"
        alt="CodeArena"
        width={160}
        height={40}
        className="relative top-8 left-10 z-10"
        priority
      />
      
      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-12 px-12 relative z-10">
        <h1 className="xl:text-2xl text-lg px-8 text-center font-body font-semibold text-text-primary leading-relaxed">
          {Info.caption}
        </h1>
        
        <div className="relative">
          <div className="absolute -inset-8 bg-neon/5 rounded-3xl blur-3xl" />
          <Image
            src={Info.src}
            alt={Info.alt}
            width={Info.width}
            height={100}
            className="px-2 relative z-10 drop-shadow-2xl"
            priority
          />
        </div>
      </div>
      
      {/* Bottom decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon/10 to-transparent" />
    </div>
  );
}
