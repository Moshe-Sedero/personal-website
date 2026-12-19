import { Activity, BadgeCheck, ClipboardList, Cloud, Cpu, Database, Eye, Handshake, MessagesSquare, PackageCheck, Radar, Route, Satellite, SatelliteDish, SquareCode, Users } from "lucide-react"
import { diagrams, type DiagramKind, type DiagramStep } from "@/data/diagrams"

const ICONS: Record<DiagramStep["icon"], typeof Cpu> = {
  requests: ClipboardList,
  compute: Cpu,
  sensor: Radar,
  datasets: Database,
  teams: Users,
  vendor: Handshake,
  release: PackageCheck,
  cloud: Cloud,
  telemetry: SatelliteDish,
  analysis: Activity,
  plan: Route,
  uplink: Satellite,
  review: MessagesSquare,
  build: SquareCode,
  preview: Eye,
  approve: BadgeCheck,
}

// A left-to-right flow (top-to-bottom on phones) drawn with HTML and lucide glyphs, so it
// stays sharp, readable at any width, and uses the site tokens.
export function FlowDiagram({ kind }: { kind: DiagramKind }) {
  const { title, steps } = diagrams[kind]
  return (
    <figure className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 sm:p-5">
      <figcaption className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)] mb-4">{title}</figcaption>
      <ol className="grid gap-3 sm:gap-2 sm:grid-flow-col sm:auto-cols-fr">
        {steps.map((step) => {
          const Icon = ICONS[step.icon]
          return (
            <li key={step.label} className="flow-step flex sm:flex-col items-center gap-3 sm:gap-2 sm:text-center">
              <span className="relative z-10 grid place-items-center w-10 h-10 flex-shrink-0 rounded-lg border border-[var(--accent-40)] bg-[var(--card)] text-[var(--accent)]">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="text-xs leading-snug text-[var(--foreground)]">{step.label}</span>
            </li>
          )
        })}
      </ol>
    </figure>
  )
}
