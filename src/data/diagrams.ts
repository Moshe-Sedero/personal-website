// Flow diagrams that replace the AI-generated images in Experience.
// Each step has an icon key (mapped to a lucide icon in FlowDiagram) and a short label.

export type DiagramKind = "pipeline" | "simulation" | "orbit" | "delivery"

export interface DiagramStep {
  icon: "requests" | "compute" | "sensor" | "datasets" | "teams" | "vendor" | "release" | "cloud" | "telemetry" | "analysis" | "plan" | "uplink" | "review" | "build" | "preview" | "approve"
  label: string
}

export const diagrams: Record<DiagramKind, { title: string; steps: DiagramStep[] }> = {
  pipeline: {
    title: "Synthetic data pipeline",
    steps: [
      { icon: "requests", label: "Scenario requests" },
      { icon: "compute", label: "Simulation at scale" },
      { icon: "sensor", label: "Synthetic sensor data" },
      { icon: "datasets", label: "5,000+ training datasets" },
      { icon: "teams", label: "Perception teams, 3 sites" },
    ],
  },
  simulation: {
    title: "Simulation operations",
    steps: [
      { icon: "vendor", label: "Vendor roadmap" },
      { icon: "release", label: "Tested releases" },
      { icon: "cloud", label: "Cloud-hosted platform" },
      { icon: "teams", label: "Trained, self-serve users" },
    ],
  },
  orbit: {
    title: "On-orbit operations loop",
    steps: [
      { icon: "telemetry", label: "Telemetry downlink" },
      { icon: "analysis", label: "Analysis and anomaly response" },
      { icon: "plan", label: "Maneuver and command planning" },
      { icon: "uplink", label: "Uplink to the satellite" },
    ],
  },
  delivery: {
    title: "How this site was delivered",
    steps: [
      { icon: "review", label: "Four AI reviewer roles" },
      { icon: "plan", label: "Phased plan, owner approval" },
      { icon: "build", label: "Build with Claude Code" },
      { icon: "preview", label: "CI and a preview per phase" },
      { icon: "approve", label: "Owner signs off, then merge" },
    ],
  },
}
