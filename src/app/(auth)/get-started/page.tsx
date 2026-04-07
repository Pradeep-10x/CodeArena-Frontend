"use client";

import React, { useState } from "react";
import LabelButton from "@/components/ui/LabelButton";
import { FcGoogle } from "react-icons/fc";
import AuthForm from "@/features/auth/components/AuthForm";
import Image from "next/image";

const Page = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = () => {
    setIsLoading(true);
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/google`;
  };

  return (
    <div className="flex flex-col items-start justify-center gap-5 p-4 sm:p-8 w-full min-w-[280px] sm:min-w-[400px] md:w-[550px] lg:w-[600px]">
      <Image
        src="/logo.svg"
        alt="CodeArena"
        width={140}
        height={32}
        className="mx-auto lg:hidden absolute top-[50px] left-1/2 transform -translate-x-1/2"
        priority
      />

      <div className="w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-neon/5 border border-neon/20 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-neon" />
          <span className="text-neon text-[10px] font-mono uppercase tracking-widest">
            Arena
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-text-primary text-left font-body">
          Welcome to CodeArena!
        </h1>
      </div>

      <AuthForm type="get-started" />

      <div className="flex flex-col gap-4 w-full">
        <div className="flex items-center gap-4 w-full">
          <div className="flex-1 h-px bg-border-void" />
          <span className="text-xs text-text-muted font-mono uppercase tracking-wider">
            or
          </span>
          <div className="flex-1 h-px bg-border-void" />
        </div>

        <LabelButton
          variant="outlined"
          className="w-full"
          onClick={handleGoogleLogin}
          disabled={isLoading}
        >
          <FcGoogle className="inline-block mr-2 text-xl" />
          <span className="text-sm normal-case tracking-normal font-body font-medium">
            Continue with Google
          </span>
        </LabelButton>
      </div>
    </div>
  );
};

export default Page;
