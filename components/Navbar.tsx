'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
}

interface NavbarProps {
  logo?: string
  navItems?: NavItem[]
  ctaLabel?: string
  ctaHref?: string
}

export default function Navbar({
  logo = 'Aurora Digital Studio',
  navItems = [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' }
  ],
  ctaLabel,
  ctaHref
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false)

  return (
    <AnimatedContent>
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <Link href="/" className="font-['Anton'] text-xl text-foreground">
            {logo}
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative text-foreground transition-colors"
              >
                <span className="font-['Bebas_Neue'] text-lg tracking-wide">{item.label}</span>
                <motion.span
                  className={cn(
                    'absolute -bottom-1 left-0 h-[2px] bg-accent transition-all duration-200',
                    // activePath logic could be improved if router info present
                    // For now, highlight on :hover.
                    'w-0 group-hover:w-full'
                  )}
                  transition={{ duration: 0.22 }}
                />
              </Link>
            ))}
            {ctaLabel && ctaHref && (
              <Button
                asChild
                className="border border-accent bg-transparent text-accent hover:bg-accent/10 transition-all"
              >
                <a href={ctaHref}>{ctaLabel}</a>
              </Button>
            )}
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
            className="text-foreground md:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </nav>

        {open && (
          <AnimatedContent>
            <div className="border-t border-border bg-card px-4 py-4 md:hidden">
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="font-['Bebas_Neue'] text-xl text-foreground"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                {ctaLabel && ctaHref && (
                  <Button
                    asChild
                    className="border border-accent bg-transparent text-accent mt-2"
                  >
                    <a href={ctaHref} onClick={() => setOpen(false)}>
                      {ctaLabel}
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </AnimatedContent>
        )}
      </header>
    </AnimatedContent>
  )
}
