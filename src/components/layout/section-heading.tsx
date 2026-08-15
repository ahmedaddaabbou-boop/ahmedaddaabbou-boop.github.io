import { Reveal } from "@/components/motion/reveal"

export function SectionHeading({
  index,
  title,
  lede,
}: {
  index: string
  title: string
  lede?: string
}) {
  return (
    <Reveal className="mb-12">
      <div className="mb-3 flex items-baseline gap-3">
        <span className="rounded-md border border-border bg-card px-2 py-1 font-mono text-xs font-semibold text-primary">
          {index}
        </span>
        <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      </div>
      {lede && <p className="max-w-xl text-muted-foreground">{lede}</p>}
    </Reveal>
  )
}
