export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroStarfield from "@/components/ReactBitsHeroStarfield";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroStarfield
          headline="Start a project with Aurora."
          subheadline="Share your timeline, deliverables, and what success looks like."
          primaryCta={{ label: "Email hello@auroradigital.studio", href: "mailto:hello@auroradigital.studio" }}
          secondaryCta={{ label: "View Services", href: "/services" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577700/site-images/hero-backgrounds/13551578.jpg"
        />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-24">
        <ContactForm />
      </AnimatedContent>
    </div>
  );
}
