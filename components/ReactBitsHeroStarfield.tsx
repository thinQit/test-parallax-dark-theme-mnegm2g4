'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { SplitText } from '@/components/ui/text/split-text'
import { BlurText } from '@/components/ui/text/blur-text'
import { Noise } from '@/components/ui/backgrounds/noise'
import { Button } from '@/components/ui/button'

interface ReactBitsHeroStarfieldProps {
  headline?: string
  subheadline?: string
  badge?: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  imageSrc?: string
  className?: string
}

export default function ReactBitsHeroStarfield({
  headline = 'CINEMATIC DIGITAL EXPERIENCES',
  subheadline = 'Aurora Digital Studio crafts bold identities, kinetic motion design, and immersive web narratives for future-focused brands.',
  badge,
  primaryCta = { label: 'View Work', href: '/work' },
  secondaryCta = { label: 'Start a Project', href: '/contact' },
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577722/site-images/hero-backgrounds/13371856.jpg',
  className = ''
}: Partial<ReactBitsHeroStarfieldProps>) {
  const { scrollY } = useScroll()
  const yBg = useTransform(scrollY, [0, 800], [0, 120])
  const yGlow = useTransform(scrollY, [0, 800], [0, -80])

  return (
    <section className={`relative min-h-screen overflow-hidden bg-background text-foreground ${className}`}>
      <motion.div style={{ y: yBg }} className="absolute inset-0">
        <Image src={imageSrc} alt="Hero background" fill unoptimized className="object-cover opacity-30" />
      </motion.div>
      <Noise className="absolute inset-0 opacity-25" />
      <motion.div style={{ y: yGlow }} className="absolute -left-20 top-1/4 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
      <motion.div style={{ y: yGlow }} className="absolute -right-20 bottom-1/4 h-64 w-64 rounded-full bg-[#7209B7]/30 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-4 py-24 md:px-6">
        <AnimatedContent>
          <div className="max-w-4xl">
            {badge && (
              <span className="inline-flex mb-3 rounded-full border border-accent/40 px-3 py-1 font-['Bebas_Neue'] text-sm tracking-wider text-accent">
                {badge}
              </span>
            )}
            <SplitText text={headline} className="font-['Anton'] text-5xl leading-[0.95] md:text-7xl" />
            <BlurText text={subheadline} className="mt-6 max-w-2xl font-['Bebas_Neue'] text-2xl text-foreground/85" />
            <div className="mt-8 flex flex-wrap gap-4">
              {primaryCta && (
                <Button asChild className="scale-100 border border-accent bg-accent/10 text-accent transition-transform hover:scale-[1.03] hover:bg-accent/20 focus-visible:ring-2 focus-visible:ring-accent">
                  <a href={primaryCta.href}>{primaryCta.label}</a>
                </Button>
              )}
              {secondaryCta && (
                <Button asChild className="border border-white/20 bg-transparent text-foreground hover:border-accent hover:text-accent">
                  <a href={secondaryCta.href}>{secondaryCta.label}</a>
                </Button>
              )}
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  )
}
