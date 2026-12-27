
import type { Metadata } from "next";

import "@/config/fonts";
import "./globals.css";

import { AppProviders } from "@/providers/app-providers";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: {
    default: "ShankLabs",
    template: "%s | ShankLabs",
  },
  description:
    "A digital ecosystem for developers, creators, and learners. Explore projects, discover resources, and build your skills.",
  applicationName: "ShankLabs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body className="antialiased">
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
