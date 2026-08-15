import { Mail, Phone } from "lucide-react"
import { GithubIcon } from "@/components/icons/github-icon"
import { profile } from "@/data/content"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
              AA
            </span>
            <div>
              <p className="text-sm font-semibold">{profile.name}</p>
              <p className="text-xs text-muted-foreground">
                {profile.role} · {profile.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-muted-foreground">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s|-/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              {profile.phone}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <GithubIcon className="size-3.5" />
              GitHub
            </a>
          </div>
        </div>

        <p className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript, Tailwind CSS,
          shadcn/ui &amp; Framer Motion.
        </p>
      </div>
    </footer>
  )
}
