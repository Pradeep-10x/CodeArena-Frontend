import React from "react";
import Image from "next/image";
import { BackButton } from "@/components/ui/BackButton";
import AuthForm from "@/features/auth/components/AuthForm";

const page = () => {
  return (
    <div className="flex flex-col items-start justify-center gap-5 px-8 sm:p-8 min-w-[320px]">
      <Image
        src="/logo.svg"
        alt="CodeArena"
        width={140}
        height={32}
        className="mx-auto lg:hidden absolute top-[30px] left-1/2 transform -translate-x-1/2"
        priority
      />

      <div className="w-full">
        <BackButton href="/get-started" />
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-text-primary text-left mt-2 font-body">
          Create an Account
        </h1>
        <p className="text-text-muted text-sm mt-1 font-body">
          Join the competitive coding arena
        </p>
      </div>

      <AuthForm type="register" />
    </div>
  );
};

export default page;
