'use client'

import Image from 'next/image'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Card } from '@/components/ui/card'

interface Member {
  name: string
  title: string
  imageUrl: string
  specialties?: string[]
}

interface TeamGridProps {
  headline?: string
  subheadline?: string
  members?: Member[]
}

export default function TeamGrid({
  headline,
  subheadline,
  members = [
    {
      name: 'Avery Stone',
      title: 'Creative Director',
      imageUrl: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577357/site-images/team-people/1181738.jpg',
      specialties: ['Brand Systems', 'Art Direction'],
    },
    {
      name: 'Niko Vale',
      title: 'Motion Lead',
      imageUrl: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577327/site-images/team-people/12899112.jpg',
      specialties: ['3D Motion', 'Title Design'],
    },
  ],
}: Partial<TeamGridProps>) {

  return (
    <AnimatedContent>
      {(headline || subheadline) && (
        <div className="mb-8">
          {headline && <h2 className="font-['Anton'] text-3xl md:text-4xl text-foreground">{headline}</h2>}
          {subheadline && <p className="text-lg text-foreground/80">{subheadline}</p>}
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <Card
            key={member.name}
            className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent/70"
          >
            <Image src={member.imageUrl} alt={member.name} width={800} height={600} unoptimized className="h-56 w-full rounded-lg object-cover" />
            <h3 className="mt-4 font-['Anton'] text-2xl">{member.name}</h3>
            <p className="font-['Bebas_Neue'] text-xl text-foreground/80">{member.title}</p>
            {member.specialties && (
              <div className="mt-3 flex flex-wrap gap-2">
                {member.specialties.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-accent/40 px-2 py-1 font-['Bebas_Neue'] text-sm text-accent"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>
    </AnimatedContent>
  )
}
