export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroStarfield from "@/components/ReactBitsHeroStarfield";
import WorkGrid from "@/components/WorkGrid";
import CinematicQuoteSection from "@/components/CinematicQuoteSection";

export default function WorkPage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroStarfield
          headline="Work that feels alive—on screens, stages, and feeds."
          subheadline="Selected brand systems, motion design, and immersive web experiences."
          primaryCta={{ label: "Request a Quote", href: "/contact" }}
          secondaryCta={{ label: "View Services", href: "/services" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771576876/site-images/corporate/1181252.jpg"
        />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-24">
        <WorkGrid />
      </AnimatedContent>
      <CinematicQuoteSection quote="Ready for a new visual era?" author="Aurora Digital Studio" />
    </div>
  );
}
