"use client";

export const dynamic = 'force-dynamic';

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { SplitText } from "@/components/ui/text/split-text";
import { BlurText } from "@/components/ui/text/blur-text";
import { ScrollRevealText } from "@/components/ui/text/scroll-reveal-text";
import { AnimatedContent } from "@/components/ui/effects/animated-content";
import { Noise } from "@/components/ui/backgrounds/noise";
import ReactBitsHeroStarfield from "@/components/ReactBitsHeroStarfield";
import SectionHeader from "@/components/SectionHeader";
import NeonButton from "@/components/NeonButton";
import AudioPlayer from "@/components/AudioPlayer";
import TourDatesTable from "@/components/TourDatesTable";
import VideoModal from "@/components/VideoModal";
import HorizontalScrollGallery from "@/components/HorizontalScrollGallery";
import ParallaxFeatureSection from "@/components/ParallaxFeatureSection";
import CinematicQuoteSection from "@/components/CinematicQuoteSection";
import TeamGrid from "@/components/TeamGrid";
import SocialLinksRow from "@/components/SocialLinksRow";
import NewsletterForm from "@/components/NewsletterForm";
import TestimonialsAnimated from "@/components/TestimonialsAnimated";
import ScrollReveal from "@/components/ScrollReveal";

export default function HomePage() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroStarfield
          headline="Aurora Digital Studio: Visual narratives that hit like a chorus."
          subheadline="A cutting-edge creative agency specializing in brand identity, motion design, and immersive digital experiences—blending artistry with technology for forward-thinking brands."
          badge="Brand • Motion • Immersive"
          primaryCta={{ label: "Book a Discovery Call", href: "/contact" }}
          secondaryCta={{ label: "Watch Our Reel", href: "/work#reel" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771576895/site-images/corporate/10041266.jpg"
          className="min-h-[90vh]"
        />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up bg-muted py-20 md:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            headline="Latest Release: The Aurora Brand System (2026)"
            subheadline="A modular identity + motion toolkit built for modern teams."
          />
          <Card className="card-hover mt-8 bg-card border-border p-8 perspective-1000 preserve-3d">
            <SplitText text="Aurora Brand System — Northline Ventures" className="text-3xl md:text-4xl" />
            <p className="mt-4 text-muted-foreground">Brand Identity + Motion System</p>
            <AudioPlayer label="Play the Motion Reel Soundbed" src="/media/aurora-soundbed-60s.mp3" />
          </Card>
        </div>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up py-20 md:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <TourDatesTable
            headline="Tour Dates: Where we’re building next"
            subheadline="Pop-ups, workshops, and on-site sprints."
            dates={[
              { date: "2026-04-18", city: "Los Angeles, CA", venue: "The Lighthouse Studio", time: "6:30 PM", title: "Motion Design Night", ctaLabel: "RSVP", ctaHref: "/contact?topic=rsvp&event=motion-design-night-la" },
              { date: "2026-05-09", city: "Austin, TX", venue: "SX Create Lab", time: "2:00 PM", title: "Immersive Web Workshop", ctaLabel: "Get Tickets", ctaHref: "/contact?topic=tickets&event=immersive-web-austin" },
              { date: "2026-06-03", city: "New York, NY", venue: "Studio 47", time: "10:00 AM", title: "Brand Sprint (On-site)", ctaLabel: "Apply", ctaHref: "/contact?topic=apply&event=brand-sprint-nyc" },
            ]}
          />
        </div>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up bg-muted py-20 md:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader headline="Videos: Motion that sells the story" subheadline="From launch films to product explainers." />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { title: "Northline — Brand Launch Film", url: "https://www.youtube.com/watch?v=VIDEO_ID_1", img: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_800,h_600,g_auto,q_auto:best,f_auto/v1771576907/site-images/corporate/10142683.jpg" },
              { title: "Kairo — Product Explainer", url: "https://www.youtube.com/watch?v=VIDEO_ID_2", img: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_800,h_600,g_auto,q_auto:best,f_auto/v1771576897/site-images/corporate/10041267.jpg" },
              { title: "Helio — Immersive Web Teaser", url: "https://vimeo.com/VIDEO_ID_3", img: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_800,h_600,g_auto,q_auto:best,f_auto/v1771576893/site-images/corporate/10041276.jpg" },
            ].map((video) => (
              <Card key={video.title} className="card-hover bg-card border-border p-4">
                <button onClick={() => setActiveVideo(video.url)} className="w-full text-left">
                  <img src={video.img} alt={video.title} className="rounded-lg w-full h-52 object-cover" />
                  <p className="mt-3">{video.title}</p>
                </button>
              </Card>
            ))}
          </div>
          <VideoModal isOpen={!!activeVideo} onClose={() => setActiveVideo(null)} videoUrl={activeVideo || ""} />
        </div>
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up py-20 md:py-24 border-b border-border">
        <HorizontalScrollGallery
          headline="Merch: Assets you can ship tomorrow"
          images={[
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771576911/site-images/corporate/11408874.jpg",
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771576897/site-images/corporate/10041273.jpg",
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771576912/site-images/corporate/10384120.jpg",
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771576892/site-images/corporate/1181305.jpg",
          ]}
        />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up bg-muted py-20 md:py-24 border-b border-border">
        <ParallaxFeatureSection
          headline="About: We design like directors—and build like engineers"
          subheadline="Aurora Digital Studio is a small, senior team focused on high-impact identity and motion systems."
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771576884/site-images/corporate/10347510.jpg"
        />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up py-20 md:py-24 border-b border-border">
        <TeamGrid
          headline="Team"
          subheadline="Small by design—senior talent on every deliverable."
          members={[
            { name: "Mara Kline", title: "Creative Director (Brand)", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577357/site-images/team-people/1181738.jpg" },
            { name: "Jae Nakamura", title: "Motion Director", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577327/site-images/team-people/12899112.jpg" },
            { name: "Sofia Reyes", title: "Interactive Lead", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577363/site-images/team-people/12903169.jpg" },
          ]}
        />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up bg-muted py-20 md:py-24 border-b border-border">
        <SocialLinksRow
          headline="Social Links: Follow the process"
          links={[
            { platform: "Instagram", handle: "@auroradigitalstudio", href: "https://instagram.com/auroradigitalstudio" },
            { platform: "Behance", handle: "Aurora Digital Studio", href: "https://behance.net/auroradigitalstudio" },
            { platform: "Vimeo", handle: "aurora-digital-studio", href: "https://vimeo.com/aurora-digital-studio" },
          ]}
        />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up py-20 md:py-24 border-b border-border">
        <NewsletterForm
          headline="Newsletter: The Neon Notes"
          subheadline="One email per month—motion breakdowns, brand system tips, and tools we actually use."
          privacyNote="No spam. Unsubscribe anytime. We never sell your email."
        />
      </AnimatedContent>

      <AnimatedContent className="animate-fade-in-up">
        <TestimonialsAnimated
          title="What clients say"
          subtitle="Clear outcomes. Strong craft."
          testimonials={[
            { quote: "Aurora gave us a launch system, not just a logo.", name: "Elena Park", designation: "CMO, Northline Ventures", src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577321/site-images/team-people/1181622.jpg" },
            { quote: "The motion language transformed how fast we publish.", name: "Jordan Hale", designation: "Head of Brand, Kairo", src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577351/site-images/team-people/12903244.jpg" },
          ]}
          autoplay
        />
      </AnimatedContent>

      <CinematicQuoteSection
        quote="Let’s build something unforgettable."
        author="Aurora Digital Studio"
      />
      <Noise />
      <ScrollReveal>
        <ScrollRevealText text="Tell us what you’re launching—and we’ll propose a visual system that moves." />
      </ScrollReveal>
      <div className="py-12 text-center">
        <NeonButton href="/contact" className="transition-all duration-200 hover:scale-105">
          Start a Project
        </NeonButton>
      </div>
    </div>
  );
}
