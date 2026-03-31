'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { AnimatedContent } from '@/components/ui/effects/animated-content'

interface NeonButtonProps {
  children?: string
  variant?: 'primary' | 'secondary'
  className?: string
}

export default function NeonButton({
  children = 'Click',
  variant = 'primary',
  className = ''
}: Partial<NeonButtonProps>) {
  return (
    <AnimatedContent>
      <Button
        className={cn(
          'scale-100 rounded-lg border px-6 py-3 transition-all duration-200 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-[#00F5D4]',
          variant === 'primary'
            ? 'border-[#00F5D4] bg-[#00F5D4]/10 text-[#00F5D4] hover:bg-[#00F5D4]/20'
            : 'border-white/30 bg-transparent text-[#fafafa] hover:border-[#00F5D4] hover:text-[#00F5D4]',
          className
        )}
      >
        {children}
      </Button>
    </AnimatedContent>
  )
}
