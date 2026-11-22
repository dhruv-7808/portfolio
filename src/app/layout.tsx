import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { MotionPreferenceProvider } from "@/components/providers/MotionPreference";
import { CursorFollower } from "@/components/ui/CursorFollower";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Dhruv Goyal — Design Head & Frontend Developer",
  description:
    "Co-Founder & Design Head at Zen-Z. I design and build real products — from the app students use to the dashboard that runs it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <MotionPreferenceProvider>
          <CursorFollower />
          {children}
        </MotionPreferenceProvider>
      </body>
    </html>
  );
}
