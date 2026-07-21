"use client"

import { useEffect, useRef, useState } from "react"

type Phase = "playing" | "flash" | "done"

export function IntroSequence() {
  const [phase, setPhase] = useState<Phase>("playing")
  const videoRef = useRef<HTMLVideoElement>(null)

  // Lock scroll while the intro is on screen
  useEffect(() => {
    if (phase === "done") return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [phase])

  // Trigger the flash, then unmount after it fades
  const startFlash = () => {
    setPhase((p) => (p === "playing" ? "flash" : p))
  }

  useEffect(() => {
    if (phase !== "flash") return
    const t = setTimeout(() => setPhase("done"), 900)
    return () => clearTimeout(t)
  }, [phase])

  // Safety net: if the video never fires onEnded (autoplay blocked, decode
  // error), reveal the portfolio anyway after a max duration.
  useEffect(() => {
    if (phase !== "playing") return
    const t = setTimeout(startFlash, 12000)
    return () => clearTimeout(t)
  }, [phase])

  if (phase === "done") return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
      role="presentation"
      aria-hidden
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        autoPlay
        muted
        playsInline
        onEnded={startFlash}
      >
        <source src="/videos/intro.mp4" type="video/mp4" />
      </video>

      {/* Skip control */}
      {phase === "playing" && (
        <button
          onClick={startFlash}
          className="absolute bottom-6 right-6 rounded-full border border-primary/40 bg-background/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-primary backdrop-blur-sm transition-colors hover:text-primary-foreground hover:bg-primary/80"
        >
          Skip Intro
        </button>
      )}

      {/* White light flash that opens into the portfolio */}
      <div
        className={
          phase === "flash"
            ? "pointer-events-none absolute inset-0 animate-[intro-flash_0.9s_ease-out_forwards] bg-white"
            : "pointer-events-none absolute inset-0 opacity-0 bg-white"
        }
      />
    </div>
  )
}
