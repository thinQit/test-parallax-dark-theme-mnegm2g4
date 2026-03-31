export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroStarfield from "@/components/ReactBitsHeroStarfield";
import { Card } from "@/components/ui/card";

export default function CapabilitiesPage() {
  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroStarfield
          headline="Capabilities: The full setlist"
          subheadline="A concise overview of what we do, what you get, and how we deliver."
          primaryCta={{ label: "Request PDF", href: "/contact?topic=capabilities-pdf" }}
          secondaryCta={{ label: "Contact", href: "/contact" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577696/site-images/hero-backgrounds/12966920.jpg"
        />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-6 grid gap-6 md:grid-cols-3">
          {[
            ["Identity", ["Logo suite + usage rules", "Typography system + scale", "Color + accessibility"]],
            ["Motion", ["Motion principles", "Transitions + title systems", "After Effects templates"]],
            ["Digital", ["Cinematic landing pages", "Interactive storytelling", "Accessibility + SEO pass"]],
          ].map(([title, items]) => (
            <Card key={title as string} className="card-hover bg-card border-border p-6">
              <h3 className="text-2xl">{title as string}</h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                {(items as string[]).map((it) => (
                  <li key={it}>• {it}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </AnimatedContent>
    </div>
  );
}
