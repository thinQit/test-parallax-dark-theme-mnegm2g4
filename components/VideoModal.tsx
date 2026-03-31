'use client'

import { X } from 'lucide-react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'

interface VideoModalProps {
  isOpen: boolean
  onClose: () => void
  videoUrl: string
}

function getEmbedUrl(url: string): string {
  if (!url) return ''
  // Support for YouTube (watch?v= or youtu.be) and Vimeo links
  try {
    let u = new URL(url)
    if (u.hostname.includes('youtube.com')) {
      let v = u.searchParams.get('v')
      if (v) return `https://www.youtube.com/embed/${v}`
    }
    if (u.hostname === 'youtu.be') {
      return `https://www.youtube.com/embed/${u.pathname.replace('/', '')}`
    }
    if (u.hostname.includes('vimeo.com')) {
      return `https://player.vimeo.com/video/${u.pathname.replace('/', '')}`
    }
  } catch {
    // fallback to passing provided url (may already be an embed)
    return url
  }
  return url
}

export default function VideoModal({
  isOpen,
  onClose,
  videoUrl
}: VideoModalProps) {
  if (!isOpen) return null

  // focus trap and esc, not implemented for brevity—add if needed
  return (
    <AnimatedContent>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        role="dialog"
        aria-modal="true"
      >
        <div className="w-full max-w-4xl rounded-xl border border-border bg-card p-3">
          <div className="mb-2 flex justify-end">
            <button onClick={onClose} className="text-foreground">
              <X />
            </button>
          </div>
          <div className="aspect-video w-full overflow-hidden rounded-lg">
            <iframe
              src={getEmbedUrl(videoUrl)}
              title="Video"
              loading="lazy"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </AnimatedContent>
  )
}
