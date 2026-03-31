"use client";
import React from "react";
import { ScrollRevealText } from "@/components/ui/text/scroll-reveal-text";
import Image from "next/image";

interface CinematicQuoteSectionProps {
  quote: string;
  author: string;
  role?: string;
  imageUrl?: string;
}

export default function CinematicQuoteSection({
  quote = "I don’t write tracks for playlists. I write them for that one moment when the lights cut out, the crowd goes silent, and the bass hits like thunder.",
  author = "NEON PULSE",
  role = "Producer • Live Performer",
  imageUrl = "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577357/site-images/team-people/1181738.jpg",
}: Partial<CinematicQuoteSectionProps>) {
  return (
    <section className="py-32 md:py-48 bg-background">
      <div className="container mx-auto max-w-5xl px-4 animate-fade-in-up">
        <ScrollRevealText
          text={quote}
          className="text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl xl:text-6xl"
        />
        <div className="mt-12 flex items-center gap-4">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={author}
              width={56}
              height={56}
              unoptimized
              className="h-14 w-14 rounded-full object-cover border border-border"
            />
          )}
          <div>
            <p className="font-semibold text-foreground">{author}</p>
            {role && <p className="text-sm text-muted-foreground">{role}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
