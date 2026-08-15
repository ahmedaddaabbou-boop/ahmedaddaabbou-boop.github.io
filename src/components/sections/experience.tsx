import { Award, BookOpen } from "lucide-react"
import { SectionHeading } from "@/components/layout/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { experienceItems } from "@/data/content"

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-border bg-secondary/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          title="Experience & Achievements"
          lede="Research publications and professional certifications."
        />

        <ol className="relative flex flex-col gap-2 border-l border-border pl-8">
          {experienceItems.map((item, i) => {
            const Icon = item.kind === "publication" ? BookOpen : Award
            return (
              <Reveal key={item.title} as="li" delay={i * 0.06} className="relative py-5">
                <span className="absolute -left-[38px] flex size-6 items-center justify-center rounded-full border border-border bg-card text-primary">
                  <Icon className="size-3" aria-hidden="true" />
                </span>
                <span className="mb-2 inline-block rounded-full bg-background px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-primary ring-1 ring-border">
                  {item.kind === "publication" ? "Publication" : "Certification"}
                </span>
                <h3 className="font-heading text-base font-bold leading-snug">{item.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{item.meta}</p>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
