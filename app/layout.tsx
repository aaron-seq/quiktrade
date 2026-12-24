import type { Metadata } from "next";
import { Anek_Latin } from "next/font/google";
import "./globals.css";

// The rupee sign is in the "latin-ext" file. Listing it loads that file early, so the sign does not change shape later.
const anek = Anek_Latin({ weight: "700", subsets: ["latin", "latin-ext"], variable: "--anek" });

export const metadata: Metadata = {
  title: "Test site: buy and sell anything, new or used",
  description: "Test site. Everything here is made up.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={anek.variable}>
      <body>{children}</body>
    </html>
  );
}
