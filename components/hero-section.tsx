"use client"

import { useState } from "react"
import Image from "next/image"
import { Radio, UserRound } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative mx-auto flex min-h-[92vh] w-full max-w-6xl flex-col justify-center px-5 py-24 sm:px-8">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
        {/* Text column */}
        <div className="order-2 md:order-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 glass px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-primary text-glow-soft">
            <Radio className="h-3.5 w-3.5 animate-flicker" />
            Flight Log // Van Anh Pham
          </span>

          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            <span className="text-glow animate-flicker">Personal Portfolio</span>{" "}
            <span className="text-foreground text-glow-soft">Phạm Vân Anh</span>
          </h1>

          <p className="mt-5 max-w-xl text-pretty font-mono text-sm leading-relaxed text-primary/90 sm:text-base">
            Aspiring Data Analyst | International Economics @ FTU | IELTS &amp; STEM Educator
          </p>

          <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            Combining analytical rigor in Python, Excel, and Power BI with innovative gamified pedagogy to make data and
            learning engaging and impactful.
          </p>
        </div>

        {/* Photo slot — parallel with name & info */}
        <div className="order-1 flex justify-center md:order-2">
          <div className="animate-float">
            <div className="relative h-52 w-52 rounded-2xl border border-primary/40 glass p-2 box-glow-strong sm:h-64 sm:w-64">
              <div className="absolute -inset-2 rounded-2xl border border-primary/20" aria-hidden />
              <div className="absolute -inset-5 rounded-3xl border border-primary/10" aria-hidden />
              {/* Replace /images/profile.jpg with your own photo */}
              <ProfilePhoto />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-primary/40 glass px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-primary text-glow-soft">
                Commander
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProfilePhoto() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary/40 text-center">
        <UserRound className="h-12 w-12 text-primary/70" />
        <span className="px-4 font-mono text-[10px] uppercase leading-relaxed tracking-wider text-muted-foreground">
          Add your photo at
          <br />
          /public/images/profile.jpg
        </span>
      </div>
    )
  }

  return (
    <Image
      src="/images/profile.jpg"
      alt="Van Anh Pham"
      width={256}
      height={256}
      className="h-full w-full rounded-xl object-cover"
      onError={() => setFailed(true)}
      priority
    />
  )
}
