"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BackButton } from "@/components/ui/BackButton";
import CustomOtp from "@/components/CustomOtp";

const VerifyPage = () => {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string>("");

  useEffect(() => {
    const registrationEmail = localStorage.getItem("registrationEmail");
    if (!registrationEmail) {
      router.push("/register");
    } else {
      setUserEmail(registrationEmail);
    }
  }, [router]);

  return (
    <div className="flex flex-col items-start justify-center gap-6 p-8">
      <Image
        src="/logo.svg"
        alt="CodeArena"
        width={140}
        height={32}
        className="mx-auto lg:hidden absolute top-[50px] left-1/2 transform -translate-x-1/2"
        priority
      />
      <div className="w-full max-w-md sm:max-w-none">
        <BackButton href="/register" />
        <div className="space-y-2 mt-4">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-text-primary text-left font-body">
            Verify Your Email
          </h1>
          <p className="text-sm text-text-secondary text-left font-body">
            We&apos;ve sent a 4-digit verification code to{" "}
            <span className="text-neon font-mono">{userEmail}</span>
          </p>
        </div>
      </div>
      <div className="w-full max-w-md mt-4 sm:mt-8">
        <CustomOtp />
      </div>
    </div>
  );
};

export default VerifyPage;
