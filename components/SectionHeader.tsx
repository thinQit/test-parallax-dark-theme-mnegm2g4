'use client'

import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'

interface SectionHeaderProps {
  eyebrow?: string
  title?: string
  subtitle?: string
  headline?: string
  subheadline?: string
  primaryCta?: string
  secondaryCta?: string
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  headline,
  subheadline,
  primaryCta = '',
  secondaryCta = ''
}: Partial<SectionHeaderProps>) {
  // Map prop aliases: headline -> title, subheadline -> subtitle if those are supplied
  const displayTitle = title || headline || 'Built for cultural impact'
  const displaySubtitle = subtitle || subheadline || 'We turn strategy into visual systems that perform across digital touchpoints.'

  return (
    <AnimatedContent>
      <div className="space-y-4">
        {eyebrow && (
          <span className="inline-flex rounded-full border border-accent/40 px-3 py-1 font-['Bebas_Neue'] text-sm tracking-wider text-accent">
            {eyebrow}
          </span>
        )}
        <h2 className="font-['Anton'] text-4xl text-foreground md:text-5xl">{displayTitle}</h2>
        <p className="max-w-2xl font-['Bebas_Neue'] text-xl text-foreground/80">{displaySubtitle}</p>
        {(primaryCta || secondaryCta) && (
          <div className="flex gap-3 pt-2">
            {primaryCta && <Button className="border border-accent bg-accent/10 text-accent">{primaryCta}</Button>}
            {secondaryCta && <Button className="border border-border bg-transparent">{secondaryCta}</Button>}
          </div>
        )}
      </div>
    </AnimatedContent>
  )
}
