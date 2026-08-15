import { motion } from "framer-motion"
import { ArrowRight, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FloatingPaths } from "@/components/hero/floating-paths"
import { heroStats, profile } from "@/data/content"

const TITLE = "Turning Data Into Decisions"

export function Hero() {
  const words = TITLE.split(" ")

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-background"
    >
      <div className="absolute inset-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      {/* Soft glow accent behind the headline — uses the theme's accent-glow token */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/3 -z-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[120px]"
        style={{ backgroundColor: "var(--accent-glow)" }}
      />

      {/*
        Vignette so the flowing background lines never fight with text
        contrast, no matter where they happen to drift — solid at the
        text column, fading to transparent toward the edges.
      */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_680px_620px_at_center,var(--background)_45%,transparent_78%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary"
        >
          {profile.role} · {profile.location}
        </motion.p>

        <h1 className="mb-8 font-heading text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
          {words.map((word, wordIndex) => (
            <span key={wordIndex} className="mr-3 inline-block last:mr-0 sm:mr-4">
              {word.split("").map((letter, letterIndex) => (
                <motion.span
                  key={`${wordIndex}-${letterIndex}`}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: wordIndex * 0.1 + letterIndex * 0.025,
                    type: "spring",
                    stiffness: 150,
                    damping: 22,
                  }}
                  className="inline-block bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mb-10 max-w-xl text-balance text-base text-muted-foreground sm:text-lg"
        >
          I clean and join messy multi-table datasets, apply the right statistical tests, and
          translate findings into prioritised recommendations — not just charts.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mb-16 flex flex-wrap items-center justify-center gap-4"
        >
          <Button size="lg" className="h-11 rounded-full px-6 text-base" asChild>
            <a href="#projects">
              View Projects
              <ArrowRight className="size-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="h-11 rounded-full px-6 text-base" asChild>
            <a href={`mailto:${profile.email}`}>
              <Mail className="size-4" />
              Get In Touch
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mx-auto flex max-w-lg items-center justify-center gap-8 border-t border-border pt-8 sm:gap-12"
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="font-mono text-2xl font-bold text-foreground sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-center text-xs text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
