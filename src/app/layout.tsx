import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk, Geist } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI CareerHub | Find work that fits",
  description: "A focused workspace for discovering your next career move.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn(dmSans.variable, spaceGrotesk.variable, "font-sans", geist.variable)}>
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
