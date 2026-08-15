import { SectionHeading } from "@/components/layout/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { Badge } from "@/components/ui/badge"
import { skillGroups } from "@/data/content"

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-border bg-secondary/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="02" title="Skills" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-primary/5">
                <h3 className="mb-4 font-heading text-sm font-semibold text-primary">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item} variant="secondary" className="font-normal">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
