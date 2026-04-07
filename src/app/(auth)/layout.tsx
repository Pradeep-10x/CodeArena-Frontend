import { ReactElement } from "react";
import { AuthHeroImage } from "./AuthHeroImage";
import { ToastProvider } from "@/providers/ToastProvider";

export type AuthChildProps = {
  image: string;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex h-screen w-full">
      <AuthHeroImage />
      <div className="bg-void flex flex-col gap-12 w-full xl:w-1/2 items-center justify-center relative">
        {/* Subtle dot grid in form area */}
        <div className="absolute inset-0 bg-dot-grid opacity-10 pointer-events-none" />
        <div className="absolute top-32 z-20">
          <ToastProvider />
        </div>
        <div className="relative z-10">{children}</div>
      </div>
    </main>
  );
}
