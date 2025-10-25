import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { MainNav } from "@/components/navigation/main-nav";
import { PlannerProvider } from "@/components/providers/planner-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudyCompass | AI Study Planner & Parent Dashboard",
  description:
    "Personalized AI-powered study planner with parent tracking, motivational therapist companion, and smart scheduling tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background antialiased`}
      >
        <PlannerProvider>
          <MainNav />
          <main className="min-h-[calc(100vh-4rem)]">
            <div className="container py-10">{children}</div>
          </main>
        </PlannerProvider>
      </body>
    </html>
  );
}
