"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BackButton } from "@/components/ui/BackButton";
import AuthForm from "@/features/auth/components/AuthForm";

const Page = () => {
  const [isResetLinkSent, setIsResetLinkSent] = useState(false);

  return (
    <div className="flex flex-col items-start justify-center gap-5 sm:p-8 min-w-[320px]">
      <Image
        src="/logo.svg"
        alt="CodeArena"
        width={140}
        height={32}
        className="mx-auto lg:hidden absolute top-[50px] left-1/2 transform -translate-x-1/2"
        priority
      />

      <div className="w-full max-w-[90%] sm:max-w-md mx-auto">
        <BackButton href="/login" />

        <div className="space-y-4 mt-4 sm:mt-6">
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-text-primary text-left font-body">
            Reset Your Password
          </h1>

          {isResetLinkSent ? (
            <div className="space-y-4">
              <p className="text-sm text-text-secondary text-left font-body leading-relaxed">
                We&apos;ve sent a password reset link to your email. Click the
                link to reset your password. If you don&apos;t see it in your
                inbox, check your spam folder.
              </p>
              <p className="text-xs text-text-muted text-left font-mono uppercase tracking-wider">
                Didn&apos;t Receive Email?
              </p>
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-text-muted text-left font-body">
              Enter the email associated with your account, and we&apos;ll send
              you a link to reset your password.
            </p>
          )}
        </div>

        <AuthForm
          type="forgot-password"
          onResetLinkSent={() => setIsResetLinkSent(true)}
        />
      </div>
    </div>
  );
};

export default Page;
