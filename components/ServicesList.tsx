'use client'

import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface ServiceItem {
  name: string
  deliverables: string
  price: string
  timeline: string
}

interface ServicesListProps {
  services?: ServiceItem[]
}

export default function ServicesList({
  services = [
    { name: 'Brand Identity System', deliverables: 'Logo suite, typography, guidelines', price: 'From $12k', timeline: '4-6 weeks' },
    { name: 'Motion Design Package', deliverables: 'Brand film, social cutdowns, stings', price: 'From $9k', timeline: '3-5 weeks' },
    { name: 'Immersive Web Experience', deliverables: 'Creative direction, UX, development', price: 'From $18k', timeline: '6-10 weeks' }
  ]
}: Partial<ServicesListProps>) {
  return (
    <AnimatedContent>
      <div className="space-y-4">
        {services.map((service) => (
          <Card key={service.name} className="rounded-xl border border-white/10 bg-[#111111] p-5">
            <div className="grid gap-2 md:grid-cols-4 md:items-center">
              <h3 className="font-['Anton'] text-2xl">{service.name}</h3>
              <p className="font-['Bebas_Neue'] text-lg text-white/80">{service.deliverables}</p>
              <p className="font-['Bebas_Neue'] text-lg text-[#00F5D4]">{service.price}</p>
              <p className="font-['Bebas_Neue'] text-lg text-white/80">{service.timeline}</p>
            </div>
          </Card>
        ))}
        <div className="flex flex-wrap gap-3 pt-3">
          <Button className="border border-[#00F5D4] bg-[#00F5D4]/10 text-[#00F5D4]">Book Discovery Call</Button>
          <Button className="border border-white/20 bg-transparent">Download Capabilities</Button>
        </div>
      </div>
    </AnimatedContent>
  )
}
