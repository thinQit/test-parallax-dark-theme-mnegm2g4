'use client';
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

interface GalleryItem {
  imageUrl: string;
  title: string;
  description?: string;
  href?: string;
}

interface HorizontalScrollGalleryProps {
  headline?: string;
  images?: string[];
  items?: GalleryItem[];
}

// If images[] are passed, convert to items
function normalizeItems(
  images?: string[],
  items?: GalleryItem[]
): GalleryItem[] {
  if (items && items.length > 0) return items;
  if (!images) return [];
  return images.map((src, i) => ({
    imageUrl: src,
    title: `Asset ${i + 1}`,
    description: "",
    href: "#",
  }));
}

export default function HorizontalScrollGallery({
  headline = "Live Visuals & Stage Moments",
  images,
  items,
}: Partial<HorizontalScrollGalleryProps>) {
  const normalizedItems = normalizeItems(images, items);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-" + (normalizedItems.length * 25 - 25) + "%"]);

  return (
    <section
      ref={containerRef}
      style={{ height: normalizedItems.length * 60 + "vh" }}
      className="relative bg-background"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="container mx-auto px-4 animate-fade-in-up">
          {headline && (
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {headline}
            </h2>
          )}
          <motion.div style={{ x: x }} className="flex gap-6 overflow-x-hidden">
            {normalizedItems.map(function (item, i) {
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="min-w-[260px] sm:min-w-[320px] md:min-w-[420px] lg:min-w-[520px] max-w-[90vw] shrink-0"
                >
                  <div className="group card-hover relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 p-6 text-foreground">
                      <h3 className="text-xl font-bold md:text-2xl">{item.title}</h3>
                      {item.description && (
                        <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
