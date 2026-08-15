import { motion, useReducedMotion } from "framer-motion"

// Adapted from the "Background Paths" community shadcn pattern.
// Color is intentionally theme-aware: a quiet ink tone in light mode,
// a glowing indigo/violet tone in dark mode (via the --primary token)
// instead of a flat white-on-black inversion.
export function FloatingPaths({ position }: { position: number }) {
  const reduceMotion = useReducedMotion()

  const paths = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position} -${189 + i * 6} -${
      312 - i * 5 * position
    } ${216 - i * 6} ${152 - i * 5 * position} ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    width: 0.5 + i * 0.03,
  }))

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="h-full w-full text-foreground/90 dark:text-primary"
        viewBox="0 0 696 316"
        fill="none"
        aria-hidden="true"
      >
        <title>Decorative flowing paths</title>
        {paths.map((path) =>
          reduceMotion ? (
            <path
              key={path.id}
              d={path.d}
              stroke="currentColor"
              strokeWidth={path.width}
              strokeOpacity={0.08 + path.id * 0.02}
            />
          ) : (
            // Draws in once on load, then holds still — no perpetual
            // looping (an earlier version pulsed opacity and swept the
            // dash offset forever, which read as the page "refreshing").
            <motion.path
              key={path.id}
              d={path.d}
              stroke="currentColor"
              strokeWidth={path.width}
              strokeOpacity={0.08 + path.id * 0.02}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 1.8 + (path.id % 10) * 0.12,
                delay: path.id * 0.015,
                ease: "easeOut",
              }}
            />
          )
        )}
      </svg>
    </div>
  )
}
