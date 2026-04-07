import type { Metadata } from "next";
import { Space_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers/redux-provider";
import { Toaster } from "react-hot-toast";
import ClickSpark from "@/components/ui/ClickSpark";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CodeArena",
  description: "Real-time coding battles — conquer every challenge",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${outfit.variable}`}>
      <body className="font-body bg-void text-text-primary antialiased">
        <ClickSpark
          sparkColor="#00FFC2"
          sparkSize={10}
          sparkRadius={15}
          sparkCount={8}
          duration={400}
          easing="ease-out"
        >
          <Providers>{children}</Providers>
        </ClickSpark>
        <Toaster
          toastOptions={{
            style: {
              background: "#1A1A2E",
              color: "#E8E8F0",
              border: "1px solid #2D2D44",
              borderRadius: "14px",
              fontFamily: "var(--font-body)",
            },
          }}
        />
      </body>
    </html>
  );
}
