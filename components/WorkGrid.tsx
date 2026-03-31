'use client'

import Image from 'next/image'
import { Play } from 'lucide-react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Card } from '@/components/ui/card'

interface WorkItem {
  title: string
  services: string[]
  result: string
  imageSrc: string
}

interface WorkGridProps {
  items?: WorkItem[]
}

export default function WorkGrid({
  items = [
    {
      title: 'Vanta Rebrand Film',
      services: ['Brand Identity', 'Motion Design'],
      result: '+42% campaign engagement',
      imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771576907/site-images/corporate/10142683.jpg'
    },
    {
      title: 'NOVA Product Launch',
      services: ['3D Motion', 'Interactive Web'],
      result: '2.1M launch views',
      imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771576895/site-images/corporate/10041266.jpg'
    }
  ]
}: Partial<WorkGridProps>) {
  return (
    <AnimatedContent>
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <Card key={item.title} className="group overflow-hidden border border-white/10 bg-[#111111]">
            <div className="relative h-56">
              <Image src={item.imageSrc} alt={item.title} fill unoptimized className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute right-3 top-3 rounded-full border border-[#00F5D4]/60 bg-black/40 p-2 text-[#00F5D4]">
                <Play size={16} />
              </div>
            </div>
            <div className="space-y-3 p-4">
              <h3 className="font-['Anton'] text-2xl text-[#fafafa]">{item.title}</h3>
              <p className="font-['Bebas_Neue'] text-lg text-white/75">{item.services.join(' • ')}</p>
              <p className="font-['Bebas_Neue'] text-lg text-[#00F5D4]">{item.result}</p>
            </div>
          </Card>
        ))}
      </div>
    </AnimatedContent>
  )
}
