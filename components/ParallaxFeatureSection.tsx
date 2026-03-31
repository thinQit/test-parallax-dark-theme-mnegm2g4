'use client';
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { AudioLines, Radio, Sparkles, Star, Zap } from "lucide-react";

interface ParallaxFeatureSectionProps {
  headline?: string;
  description?: string;
  subheadline?: string;
  imageUrl?: string;
  imageSrc?: string;
  imageOnRight?: boolean;
  features?: { icon: string; title: string; description: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}

// Supports alternate prop names: subheadline -> description, imageSrc -> imageUrl
export default function ParallaxFeatureSection({
  headline = "Built for Loud Nights and Bigger Crowds",
  description,
  subheadline,
  imageUrl,
  imageSrc,
  imageOnRight = true,
  features = [
    { icon: "AudioLines", title: "Signature Sound", description: "Dark melodic textures with festival-ready low end." },
    { icon: "Zap", title: "Live Energy", description: "Dynamic transitions that keep momentum high from first drop to final beat." },
    { icon: "Sparkles", title: "Visual Sync", description: "Lighting and visuals timed to every key progression and impact hit." },
  ],
  ctaLabel = "View Tour Dates",
  ctaHref = "#tour-dates",
}: Partial<ParallaxFeatureSectionProps>) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  // prop alias handling
  const imageFinal = imageUrl || imageSrc || "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771578319/site-images/events/12954019.jpg";
  const descriptionFinal = description || subheadline || "From studio-crafted synth layers to high-impact live drops, every set is engineered to feel cinematic and unforgettable.";

  const iconMap: Record<string, React.ElementType> = {
    AudioLines,
    Radio,
    Sparkles,
    Star,
    Zap,
  };

  const imageCol = (
    <motion.div style={{ y: imageY }} className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border card-hover">
      <Image src={imageFinal} alt={headline} fill unoptimized className="object-cover transition-transform duration-500 hover:scale-105" />
    </motion.div>
  );

  const textCol = (
    <motion.div style={{ y: textY }} className="flex flex-col justify-center">
      <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">{headline}</h2>
      <p className="mt-4 text-lg text-muted-foreground">{descriptionFinal}</p>
      {features && features.length > 0 && (
        <div className="mt-8 grid gap-4">
          {features.map(function (f, i) {
            const Icon = iconMap[f.icon] || Star;
            return (
              <div key={i} className="flex gap-4">
                <span className="text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
      {ctaLabel && ctaHref && (
        <div className="mt-8">
          <Button asChild className="transition-all duration-200 hover:scale-105">
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        </div>
      )}
    </motion.div>
  );

  return (
    <section ref={ref} className="py-20 md:py-24 overflow-hidden bg-background">
      <div className="container mx-auto max-w-7xl px-4 animate-fade-in-up">
        <div className={"grid items-center gap-12 md:gap-16 md:grid-cols-2 " + (imageOnRight ? "" : "md:[direction:rtl] md:[&>*]:[direction:ltr]")}>
          {imageOnRight ? (
            <>
              {textCol}
              {imageCol}
            </>
          ) : (
            <>
              {imageCol}
              {textCol}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
