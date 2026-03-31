'use client'

import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Noise } from '@/components/ui/backgrounds/noise'
import { Button } from '@/components/ui/button'

interface FooterProps {
  ctaTitle?: string
  ctaText?: string
  email?: string
  address?: string
}

export default function Footer({
  ctaTitle = 'Ready to build your next iconic brand moment?',
  ctaText = 'Book a strategy call',
  email = 'hello@auroradigital.studio',
  address = '48 Mercer St, New York, NY 10013'
}: Partial<FooterProps>) {
  return (
    <AnimatedContent>
      <footer className="relative overflow-hidden border-t border-white/10 bg-[#09090b] text-[#fafafa]">
        <Noise className="pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6">
          <div className="mb-10 rounded-xl border border-[#00F5D4]/30 bg-[#111111] p-6 md:p-8">
            <h3 className="font-['Anton'] text-3xl md:text-4xl">{ctaTitle}</h3>
            <Button className="mt-5 border border-[#00F5D4] bg-transparent text-[#00F5D4] hover:bg-[#00F5D4]/10">
              {ctaText}
            </Button>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="font-['Anton'] text-2xl">Aurora Digital Studio</p>
              <p className="mt-2 max-w-sm font-['Bebas_Neue'] text-lg text-white/80">
                Brand identity, motion systems, and immersive digital experiences for ambitious teams.
              </p>
            </div>

            <div>
              <p className="mb-3 font-['Anton'] text-xl">Quick Links</p>
              <div className="space-y-2 font-['Bebas_Neue'] text-lg">
                <Link href="#work" className="block hover:text-[#00F5D4]">Work</Link>
                <Link href="#services" className="block hover:text-[#00F5D4]">Services</Link>
                <Link href="#process" className="block hover:text-[#00F5D4]">Process</Link>
              </div>
            </div>

            <div className="space-y-3 font-['Bebas_Neue'] text-lg">
              <p className="mb-2 font-['Anton'] text-xl">Contact</p>
              <div className="flex items-center gap-2 text-white/90">
                <MapPin size={18} className="text-[#00F5D4]" />
                <span>{address}</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Mail size={18} className="text-[#00F5D4]" />
                <a href={"mailto:" + email} className="hover:text-[#00F5D4]">{email}</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </AnimatedContent>
  )
}
