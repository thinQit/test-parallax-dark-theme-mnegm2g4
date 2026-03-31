'use client'

import { AnimatedContent } from '@/components/ui/effects/animated-content'

interface Step {
  title: string
  detail: string
}

interface ProcessTimelineProps {
  steps?: Step[]
}

export default function ProcessTimeline({
  steps = [
    { title: '01 Discovery', detail: 'Audit, positioning, and narrative alignment.' },
    { title: '02 Concept', detail: 'Visual language, motion direction, and prototypes.' },
    { title: '03 Production', detail: 'Design systems, animation, and immersive builds.' },
    { title: '04 Launch', detail: 'Delivery, rollout assets, and optimization.' }
  ]
}: Partial<ProcessTimelineProps>) {
  return (
    <div className="relative space-y-8 border-l border-white/15 pl-6">
      {steps.map((step) => (
        <AnimatedContent key={step.title}>
          <div className="relative">
            <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-[#00F5D4]" />
            <h3 className="font-['Anton'] text-2xl text-[#fafafa]">{step.title}</h3>
            <p className="font-['Bebas_Neue'] text-xl text-white/80">{step.detail}</p>
          </div>
        </AnimatedContent>
      ))}
    </div>
  )
}
