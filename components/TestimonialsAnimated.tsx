'use client'
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedContent } from "@/components/ui/effects/animated-content";
import Image from "next/image";

interface TestimonialItem {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface TestimonialsAnimatedProps {
  headline?: string;
  subheadline?: string;
  title?: string;
  subtitle?: string;
  testimonials?: TestimonialItem[];
  autoplay?: boolean;
}

export default function TestimonialsAnimated({
  headline,
  subheadline,
  title,
  subtitle,
  testimonials = [
    {
      quote: "A masterclass in pacing and atmosphere. The crowd stayed locked in from start to finish.",
      name: "Ari Mendoza",
      designation: "Festival Director, Nightwave",
      src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577321/site-images/team-people/1181622.jpg",
    },
    {
      quote: "Massive low-end, cinematic transitions, and flawless control of energy. Instant rebook.",
      name: "Lena Cross",
      designation: "Talent Buyer, Arc District",
      src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577351/site-images/team-people/12903244.jpg",
    }
  ],
  autoplay = true,
}: Partial<TestimonialsAnimatedProps>) {
  const [current, setCurrent] = useState(0);

  useEffect(
    function () {
      if (!autoplay || testimonials.length === 0) return;
      const timer = setInterval(function () {
        setCurrent((c) => (c + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(timer);
    },
    [autoplay, testimonials.length]
  );

  const t = testimonials[current] || { quote: "", name: "", designation: "", src: "" };
  const displayHeadline = headline || title || "What Promoters Are Saying";
  const displaySubheadline = subheadline || subtitle || "From intimate venues to festival stages, the response has been electric.";

  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <AnimatedContent animation="fadeUp">
          <div className="mx-auto mb-12 max-w-2xl text-center animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{displayHeadline}</h2>
            {displaySubheadline && (
              <p className="mt-4 text-lg text-muted-foreground">{displaySubheadline}</p>
            )}
          </div>
        </AnimatedContent>
        <div className="mx-auto max-w-3xl card-hover rounded-xl border border-border bg-card p-8 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="mx-auto mb-6 h-16 w-16 overflow-hidden rounded-full border border-border">
                {t.src && <Image src={t.src} alt={t.name} width={64} height={64} unoptimized className="h-full w-full object-cover" />}
              </div>
              <blockquote className="text-lg md:text-xl italic text-foreground">&ldquo;{t.quote}&rdquo;</blockquote>
              <div className="mt-4">
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.designation}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map(function (_, i) {
              return (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={
                    "h-2 rounded-full transition-all duration-200 " +
                    (i === current
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted")
                  }
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
