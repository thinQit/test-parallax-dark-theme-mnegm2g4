'use client'

import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'

interface TourDate {
  date: string
  city: string
  venue: string
  time: string
  title?: string
  ctaLabel?: string
  ctaHref?: string
}

interface TourDatesTableProps {
  dates?: TourDate[]
  headline?: string
  subheadline?: string
}

export default function TourDatesTable({
  dates = [
    { date: 'May 21', city: 'Los Angeles', venue: 'Neon Hall', time: '8:00 PM' }
  ],
  headline,
  subheadline
}: Partial<TourDatesTableProps>) {
  return (
    <AnimatedContent>
      {headline && <h2 className="font-['Anton'] text-3xl md:text-4xl text-foreground mb-2">{headline}</h2>}
      {subheadline && <p className="mb-4 text-lg text-foreground/80">{subheadline}</p>}
      <div className="space-y-3">
        {dates.map((show, i) => (
          <div key={show.date + show.city + (i || '')} className="rounded-xl border border-border bg-card p-4">
            <div className="grid gap-2 md:grid-cols-6 md:items-center">
              <p className="font-['Anton'] text-xl text-accent">{show.date}</p>
              <p className="font-['Bebas_Neue'] text-xl">{show.city}</p>
              <p className="font-['Bebas_Neue'] text-xl text-foreground/80">{show.venue}</p>
              <p className="font-['Bebas_Neue'] text-xl text-foreground/80">{show.time}</p>
              {/* title is extra col if present */}
              {show.title ? (
                <p className="md:col-span-1 text-sm text-foreground">{show.title}</p>
              ) : (
                <span />
              )}
              {show.ctaLabel && show.ctaHref ? (
                <Button asChild className="border border-accent/50 bg-transparent text-accent hover:bg-accent/10">
                  <a href={show.ctaHref}>{show.ctaLabel}</a>
                </Button>
              ) : (
                <Button className="border border-accent/50 bg-transparent text-accent hover:bg-accent/10">
                  RSVP
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </AnimatedContent>
  )
}
