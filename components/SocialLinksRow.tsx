'use client'

import { Instagram, Linkedin, Music2, Youtube, Globe, Video } from 'lucide-react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'

// Accept missing icon and try to infer from platform
interface SocialItem {
  platform: string
  handle: string
  href: string
  icon?: string
}

interface SocialLinksRowProps {
  headline?: string
  links?: SocialItem[]
}

const platformIcons: Record<string, JSX.Element> = {
  Instagram: <Instagram size={18} />,
  YouTube: <Youtube size={18} />,
  Youtube: <Youtube size={18} />,
  Linkedin: <Linkedin size={18} />,
  Behance: <Globe size={18} />,
  Vimeo: <Video size={18} />,
}

export default function SocialLinksRow({
  headline,
  links = [
    { platform: 'Instagram', handle: '@auroradigital', href: '#', icon: 'Instagram' },
    { platform: 'YouTube', handle: 'Aurora Studio', href: '#', icon: 'Youtube' },
    { platform: 'LinkedIn', handle: 'Aurora Digital Studio', href: '#', icon: 'Linkedin' },
  ],
}: Partial<SocialLinksRowProps>) {
  return (
    <AnimatedContent>
      {headline && (
        <h2 className="font-['Anton'] text-3xl md:text-4xl text-foreground mb-4">{headline}</h2>
      )}
      <div className="grid gap-4 md:grid-cols-3">
        {links.map((link) => {
          const chosenIcon =
            link.icon && platformIcons[link.icon]
              ? platformIcons[link.icon]
              : platformIcons[link.platform] || <Music2 size={18} />

          return (
            <a
              key={link.platform}
              href={link.href}
              className="group rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent focus-visible:outline-accent"
            >
              <div className="flex items-center gap-2 text-accent">
                {chosenIcon}
                <span>{link.platform}</span>
              </div>
              <p className="mt-2 font-['Bebas_Neue'] text-xl text-foreground">{link.handle}</p>
              <span className="mt-2 block h-[2px] w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          )
        })}
      </div>
    </AnimatedContent>
  )
}
