import type { Metadata } from "next";
import { Anton, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FooterMultiColumn from "@/components/FooterMultiColumn";
import { ScrollProgressBar } from "@/components/ui/effects/scroll-progress-bar";
import { SmoothScroll } from "@/components/ui/effects/smooth-scroll";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas" });

export const metadata: Metadata = {
  title: "Aurora Digital Studio — Brand Identity, Motion Design & Immersive Digital",
  description:
    "Aurora Digital Studio is a cutting-edge creative agency crafting brand identity systems, motion design, and immersive digital experiences for forward-thinking brands.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${bebas.variable}`}>
      <body className="bg-background text-foreground">
        <div className="film-grain pointer-events-none fixed inset-0 z-[1] opacity-30" />
        <Navbar
          logo="Aurora Digital Studio"
          navItems={[
            { label: "Home", href: "/" },
            { label: "Work", href: "/work" },
            { label: "Services", href: "/services" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="Book a Discovery Call"
          ctaHref="/contact"
        />
        <SmoothScroll>
          <ScrollProgressBar />
          <main className="relative z-[2]">{children}</main>
        </SmoothScroll>
        <Footer />
        <FooterMultiColumn
          brand="Aurora Digital Studio"
          description="Brand identity, motion design, and immersive digital experiences—crafted like a headliner."
          columns={[
            {
              title: "Navigate",
              links: [
                { label: "Work", href: "/work" },
                { label: "Services", href: "/services" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Resources",
              links: [
                { label: "Capabilities", href: "/capabilities" },
                { label: "Newsletter", href: "/contact?topic=newsletter" },
                { label: "Start a Project", href: "/contact" },
              ],
            },
          ]}
          copyright="© 2026 Aurora Digital Studio. All rights reserved."
        />
      </body>
    </html>
  );
}
