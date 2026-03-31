'use client'

import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface ContactFormProps {
  heading?: string
}

export default function ContactForm({
  heading = 'Tell us about your next project'
}: Partial<ContactFormProps>) {
  return (
    <AnimatedContent>
      <form className="space-y-4 rounded-xl border border-white/10 bg-[#111111] p-6">
        <h3 className="font-['Anton'] text-3xl text-[#fafafa]">{heading}</h3>
        <Input placeholder="Your name" className="border-white/20 bg-[#0D0D0D] text-[#fafafa]" />
        <Input type="email" placeholder="Email" className="border-white/20 bg-[#0D0D0D] text-[#fafafa]" />
        <Input placeholder="Service (Brand / Motion / Web)" className="border-white/20 bg-[#0D0D0D] text-[#fafafa]" />
        <Input placeholder="Budget range" className="border-white/20 bg-[#0D0D0D] text-[#fafafa]" />
        <Input placeholder="Timeline" className="border-white/20 bg-[#0D0D0D] text-[#fafafa]" />
        <textarea
          placeholder="Project details"
          className="min-h-[120px] w-full rounded-md border border-white/20 bg-[#0D0D0D] p-3 text-[#fafafa] outline-none focus:border-[#00F5D4]"
        />
        <Button className="border border-[#00F5D4] bg-[#00F5D4]/10 text-[#00F5D4]">Send Inquiry</Button>
      </form>
    </AnimatedContent>
  )
}
