'use client'

import { useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'

interface AudioPlayerProps {
  src?: string
  label?: string
}

export default function AudioPlayer({
  src = '',
  label = 'Latest Release Preview'
}: Partial<AudioPlayerProps>) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(1)

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) audioRef.current.pause()
    else audioRef.current.play()
    setPlaying(!playing)
  }

  return (
    <AnimatedContent>
      <div className="rounded-xl border border-border bg-card p-4 text-foreground">
        <p className="font-['Anton'] text-xl">{label}</p>
        <audio
          ref={audioRef}
          src={src}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 1)}
        />
        <div className="mt-4 flex items-center gap-4">
          <button onClick={toggle} className="rounded-full border border-accent/50 p-2 text-accent">
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <input
            type="range"
            min={0}
            max={duration}
            value={time}
            onChange={(e) => {
              const value = Number(e.target.value)
              setTime(value)
              if (audioRef.current) audioRef.current.currentTime = value
            }}
            className="w-full accent-accent"
          />
          <span className="w-16 text-right font-['Bebas_Neue'] text-lg">
            {Math.floor(time)}s
          </span>
        </div>
      </div>
    </AnimatedContent>
  )
}
