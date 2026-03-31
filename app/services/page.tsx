export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroStarfield from "@/components/ReactBitsHeroStarfield";
import ServicesList from "@/components/ServicesList";
import ProcessTimeline from "@/components/ProcessTimeline";

export default function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroStarfield
          headline="Services built as systems—so your brand stays consistent at speed."
          subheadline="Choose a focused engagement or combine modules for a full launch."
          primaryCta={{ label: "Get a Proposal", href: "/contact?topic=proposal" }}
          secondaryCta={{ label: "See Work", href: "/work" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577722/site-images/hero-backgrounds/13371856.jpg"
        />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-24 bg-muted">
        <ServicesList />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-24">
        <ProcessTimeline />
      </AnimatedContent>
    </div>
  );
}
