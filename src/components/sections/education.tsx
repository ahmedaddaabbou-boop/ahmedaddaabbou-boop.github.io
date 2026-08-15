import { GraduationCap } from "lucide-react"
import { SectionHeading } from "@/components/layout/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { educationItems } from "@/data/content"

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="05" title="Education" />

        <div className="flex flex-col gap-4">
          {educationItems.map((item, i) => (
            <Reveal key={item.degree} delay={i * 0.06}>
              <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-start">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <GraduationCap className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-heading text-base font-bold">{item.degree}</h3>
                    <span className="font-mono text-xs text-primary">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-foreground/80">{item.institution}</p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{item.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
