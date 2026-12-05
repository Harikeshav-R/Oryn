// oryn — AI that knows everything you've seen, said, or heard
// https://oryn.dev

import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { LocalizationProvider } from "./localization-provider";

export const metadata: Metadata = {
  title: "Oryn Workflows",
  description: "See how your work actually flows, where time goes, and what gets stuck.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><LocalizationProvider>{children}</LocalizationProvider></body></html>;
}
