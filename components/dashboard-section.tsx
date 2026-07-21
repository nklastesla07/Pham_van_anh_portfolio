"use client"

import { useState } from "react"
import { Orbit, Rocket, Trophy, Cpu, BookOpen, Target, Briefcase, Calendar } from "lucide-react"

const TABS = [
  { id: "skills", label: "Orbital Skills & Tools", icon: Orbit },
  { id: "logs", label: "Flight Logs", icon: Rocket },
  { id: "milestones", label: "Mission Milestones", icon: Trophy },
] as const

type TabId = (typeof TABS)[number]["id"]

const SKILL_GROUPS = [
  {
    icon: Cpu,
    title: "Data Analytics",
    items: ["Python (Pandas, Scikit-Learn)", "Microsoft Excel", "Power BI"],
  },
  {
    icon: BookOpen,
    title: "Pedagogy",
    items: [
      "Gamified Learning (Kahoot, Quizizz, Interactive Modules)",
      "IELTS Tutoring (Band 3.5 – 6.0)",
    ],
  },
  {
    icon: Target,
    title: "Core Strengths",
    items: ["Problem Solving", "Leadership", "Strategic MarCom"],
  },
]

const FLIGHT_LOGS = [
  {
    role: "English & IELTS Tutor / TA",
    period: "Aug 2025 – Present",
    detail: "Custom roadmaps for 3.5–6.0 band students using gamification.",
  },
  {
    role: "STEM & Secondary Educator",
    period: "Dec 2025 – Present",
    detail: "Teaching Math, Physics, English for 9th-grade entrance exams.",
  },
  {
    role: "MarCom Associate @ BNA Vietnam",
    period: "Nov 2025 – Jul 2026",
    detail: "Executing media plans for a national network of 180+ clubs.",
  },
  {
    role: "Vice President @ Books & Action Club — LHP High School",
    period: "High School",
    detail: "Led reading promotion events and team operations.",
  },
]

const MILESTONES = [
  {
    title: "Computer Science & STEM",
    items: [
      "1st Prize — City CS Olympiad (Free Pascal)",
      "2nd Prize — City Science & Engineering Fair (IoT Temperature & Attendance Device for COVID-19)",
    ],
  },
  {
    title: "Physics Distinction",
    items: ["3rd Prize — Provincial Physics Olympiad", "Perfect 10.0 GPA across 3 years"],
  },
  {
    title: "English & Literature",
    items: ["3rd Prize — City English Olympiad (GPA 9.4)", "2nd Prize — City Literature Competition"],
  },
]

export function DashboardSection() {
  const [active, setActive] = useState<TabId>("skills")

  return (
    <section id="telemetry" className="mx-auto w-full max-w-6xl scroll-mt-8 px-5 py-16 sm:px-8">
      <div className="mb-8 flex flex-col items-center text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary text-glow-soft">
          // Onboard Telemetry
        </span>
        <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-glow sm:text-4xl">
          Systems Dashboard
        </h2>
      </div>

      {/* Tab bar */}
      <div className="flex flex-wrap justify-center gap-3">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const isActive = active === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                isActive
                  ? "border-primary/60 bg-primary/15 text-primary text-glow box-glow-strong"
                  : "border-primary/25 glass text-muted-foreground glow-interactive hover:text-primary"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Panels */}
      <div className="mt-8">
        {active === "skills" && (
          <div className="grid gap-5 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => {
              const Icon = group.icon
              return (
                <div
                  key={group.title}
                  className="rounded-xl border border-primary/25 glass p-6 box-glow transition-all duration-300 hover:-translate-y-1 hover:box-glow-strong"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary text-glow-soft">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-foreground">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary text-glow-soft shadow-[0_0_8px_var(--amber-glow)]" />
                        <span className="glow-interactive">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        )}

        {active === "logs" && (
          <div className="relative space-y-4 before:absolute before:left-[9px] before:top-2 before:h-full before:w-px before:bg-primary/25 sm:before:left-[11px]">
            {FLIGHT_LOGS.map((log) => (
              <div key={log.role} className="relative pl-8 sm:pl-10">
                <span className="absolute left-0 top-2 grid h-5 w-5 place-items-center rounded-full border border-primary/50 bg-background text-primary shadow-[0_0_12px_var(--amber-glow)] sm:h-6 sm:w-6">
                  <Briefcase className="h-3 w-3" />
                </span>
                <div className="rounded-xl border border-primary/25 glass p-5 box-glow transition-all duration-300 hover:box-glow-strong">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-semibold text-foreground glow-interactive">{log.role}</h3>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-primary/90">
                      <Calendar className="h-3.5 w-3.5" />
                      {log.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{log.detail}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {active === "milestones" && (
          <div className="grid gap-5 md:grid-cols-3">
            {MILESTONES.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-primary/25 glass p-6 box-glow transition-all duration-300 hover:-translate-y-1 hover:box-glow-strong"
              >
                <div className="mb-4 flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-primary text-glow-soft" />
                  <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-glow">{group.title}</h3>
                </div>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_var(--amber-glow)]" />
                      <span className="glow-interactive">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
