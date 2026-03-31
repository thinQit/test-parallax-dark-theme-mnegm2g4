'use client'

import { useState } from 'react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface NewsletterFormProps {
  headline?: string
  subheadline?: string
  privacyNote?: string
}

export default function NewsletterForm({
  headline = 'Get drops, tour updates, and behind-the-scenes motion tests.',
  subheadline,
  privacyNote = 'We respect your privacy. Unsubscribe anytime.',
}: Partial<NewsletterFormProps>) {
  const [email, setEmail] = useState('')

  return (
    <AnimatedContent>
      <form action="/contact" className="rounded-xl border border-border bg-card p-6">
        <h3 className="font-['Anton'] text-3xl text-foreground">{headline}</h3>
        {subheadline && <p className="mt-1 font-['Bebas_Neue'] text-lg text-foreground/70">{subheadline}</p>}
        <div className="mt-4 flex flex-col gap-3 md:flex-row">
          <Input
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="border-border bg-background text-foreground"
          />
          <Button type="submit" className="border border-accent bg-accent/10 text-accent">
            Subscribe
          </Button>
        </div>
        <p className="mt-3 font-['Bebas_Neue'] text-sm text-muted-foreground">{privacyNote}</p>
      </form>
    </AnimatedContent>
  )
}
