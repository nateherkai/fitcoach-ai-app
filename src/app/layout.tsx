import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FitCoach AI | Your Personal Fitness Coach",
  description:
    "Get personalized fitness advice, workout plans, and nutrition guidance from your AI fitness coach.",
  keywords: ["fitness", "AI", "coach", "workout", "nutrition", "health"],
  authors: [{ name: "FitCoach AI" }],
  openGraph: {
    title: "FitCoach AI | Your Personal Fitness Coach",
    description:
      "Get personalized fitness advice, workout plans, and nutrition guidance from your AI fitness coach.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--bg-base)] text-[var(--text-primary)]`}
      >
        {children}
      </body>
    </html>
  );
}
