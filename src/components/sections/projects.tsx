import { ArrowUpRight } from "lucide-react"
import { SectionHeading } from "@/components/layout/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { GithubIcon } from "@/components/icons/github-icon"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { projects } from "@/data/content"

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          title="Projects"
          lede="Four end-to-end analyses, each with a verified, runnable repo on GitHub."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <Card className="group flex h-full flex-col gap-4 rounded-2xl border-border p-7 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-lg font-bold leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{project.subtitle}</p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-secondary px-2.5 py-1 font-mono text-[11px] font-semibold text-primary">
                    {project.stat}
                  </span>
                </div>

                <ul className="flex flex-1 flex-col gap-2.5">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-2.5 text-sm text-muted-foreground">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-primary/60" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="font-normal">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-foreground transition-colors group-hover:text-primary"
                >
                  <GithubIcon className="size-4" />
                  View on GitHub
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
