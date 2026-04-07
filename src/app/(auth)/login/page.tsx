import React from "react";
import Image from "next/image";
import { BackButton } from "@/components/ui/BackButton";
import AuthForm from "@/features/auth/components/AuthForm";

const Page = () => {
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
        <BackButton href="/get-started" />
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-text-primary text-left mt-2 font-body">
          Login
        </h1>
        <p className="text-text-muted text-sm mt-1 font-body">
          Welcome back to the arena
        </p>
      </div>

      <AuthForm type="login" />
    </div>
  );
};

export default Page;
