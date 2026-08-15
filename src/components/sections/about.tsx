import { Languages, Mail, MapPin, Phone } from "lucide-react"
import { SectionHeading } from "@/components/layout/section-heading"
import { Reveal } from "@/components/motion/reveal"
import { GithubIcon } from "@/components/icons/github-icon"
import { languages, profile } from "@/data/content"

const facts = [
  { icon: MapPin, label: "Location", value: profile.location },
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s|-/g, "")}` },
  { icon: GithubIcon, label: "GitHub", value: profile.githubHandle, href: profile.github },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" title="About" />

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal delay={0.05}>
            <p className="text-lg leading-relaxed text-muted-foreground">{profile.summary}</p>
            <p className="mt-4 font-medium text-foreground">{profile.targeting}</p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-border bg-card p-6">
              <dl className="flex flex-col gap-5">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                      <fact.icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                        {fact.label}
                      </dt>
                      {fact.href ? (
                        <dd className="truncate">
                          <a
                            href={fact.href}
                            target={fact.href.startsWith("http") ? "_blank" : undefined}
                            rel={fact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="font-medium text-foreground hover:text-primary"
                          >
                            {fact.value}
                          </a>
                        </dd>
                      ) : (
                        <dd className="truncate font-medium text-foreground">{fact.value}</dd>
                      )}
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Languages className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                      Languages
                    </dt>
                    <dd className="font-medium text-foreground">
                      {languages.map((l) => `${l.code} (${l.level})`).join(" · ")}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
