export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroStarfield from "@/components/ReactBitsHeroStarfield";
import TeamGrid from "@/components/TeamGrid";
import ParallaxFeatureSection from "@/components/ParallaxFeatureSection";

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroStarfield
          headline="A studio built for bold brands and clean execution."
          subheadline="We blend creative direction, motion craft, and engineering."
          primaryCta={{ label: "Meet Us on a Call", href: "/contact" }}
          secondaryCta={{ label: "See Work", href: "/work" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577732/site-images/hero-backgrounds/12778855.jpg"
        />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-24">
        <TeamGrid />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-24 bg-muted">
        <ParallaxFeatureSection
          headline="Studio Details"
          subheadline="Arts District, Los Angeles • Mon–Fri 10:00 AM–6:00 PM PT"
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577719/site-images/hero-backgrounds/14297430.jpg"
        />
      </AnimatedContent>
    </div>
  );
}
