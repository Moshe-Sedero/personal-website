import s from "./datasheet.module.css"

const pins = {
  left: ["STAKEHOLDERS", "REQUIREMENTS", "VENDOR", "RISK_IN"],
  right: ["PLAN", "DECISIONS", "RELEASE", "GND (calm)"],
}

const specs = [
  ["Engineering experience", "14+", "years"],
  ["ML training datasets delivered", "5,000+", "sets"],
  ["On-time delivery, datasets", "90", "%"],
  ["Satellite operators trained", "100+", "people"],
  ["Sites supported in parallel", "3", "sites"],
]

const revisions = [
  ["D", "2025", "Cloud and applied AI added. AI assistant now on-chip."],
  ["C", "2021", "Ported from orbit to road: simulation and synthetic data at GM."],
  ["B", "2011", "First flight: satellite operations at IAI. No undo function available."],
  ["A", "-", "Initial release. B.Sc. Aerospace Engineering, Technion."],
]

export default function Datasheet() {
  return (
    <main className={s.desk}>
      <article className={s.sheet}>
        <header className={s.head}>
          <div>
            <p className={s.part}>MS-14</p>
            <h1>Technical Program Manager for Systems That Can&apos;t Fail</h1>
          </div>
          <p className={s.docno}>Moshe Sedero<br />Rev. D, 2026<br />Status: ACTIVE</p>
        </header>

        <div className={s.cols}>
          <section className={s.pinout}>
            <h2>1 Pin configuration</h2>
            <svg viewBox="0 0 460 330" role="img" aria-label="Chip diagram. Inputs: stakeholders, requirements, vendor, risk. Outputs: plan, decisions, release, ground.">
              <g className={s.dim}>
                <line x1="150" y1="22" x2="310" y2="22" />
                <line x1="150" y1="14" x2="150" y2="42" />
                <line x1="310" y1="14" x2="310" y2="42" />
                <text x="230" y="15" textAnchor="middle">14+ YR</text>
              </g>
              <rect x="150" y="48" width="160" height="250" className={s.chip} />
              <path d="M214 48a16 16 0 0 0 32 0" className={s.notch} />
              <text x="230" y="166" textAnchor="middle" className={s.mark}>MS-14</text>
              <text x="230" y="188" textAnchor="middle" className={s.submark}>SEDERO 1126</text>
              {pins.left.map((p, i) => (
                <g key={p}>
                  <rect x="128" y={78 + i * 56} width="22" height="14" className={s.pin} />
                  <text x="162" y={89 + i * 56} className={s.pinNo}>{i + 1}</text>
                  <text x="120" y={90 + i * 56} textAnchor="end" className={s.pinName}>{p}</text>
                </g>
              ))}
              {pins.right.map((p, i) => (
                <g key={p}>
                  <rect x="310" y={78 + i * 56} width="22" height="14" className={s.pin} />
                  <text x="298" y={89 + i * 56} textAnchor="end" className={s.pinNo}>{8 - i}</text>
                  <text x="340" y={90 + i * 56} className={s.pinName}>{p}</text>
                </g>
              ))}
            </svg>
          </section>

          <section>
            <h2>2 Description</h2>
            <p>
              The MS-14 converts ambiguous, multi-team input into shipped systems. It was qualified in orbit, re-qualified on
              the road, and runs hot on hard problems.
            </p>
            <h2>3 Absolute maximum ratings</h2>
            <table>
              <tbody>
                <tr><td>Ambiguity at input</td><td>No limit found</td></tr>
                <tr><td>Status meetings without a decision</td><td>1</td></tr>
                <tr><td>Untracked risks</td><td>0</td></tr>
              </tbody>
            </table>
            <p className={s.note}>Exceeding these ratings may cause a polite follow-up email.</p>
          </section>

          <section>
            <h2>4 Measured characteristics</h2>
            <table className={s.specs}>
              <thead><tr><th>Parameter</th><th>Typ</th><th>Unit</th></tr></thead>
              <tbody>
                {specs.map(([p, v, u]) => (<tr key={p}><td>{p}</td><td>{v}</td><td>{u}</td></tr>))}
              </tbody>
            </table>
          </section>

          <section>
            <h2>5 Revision history</h2>
            <table className={s.revs}>
              <tbody>
                {revisions.map(([r, y, t]) => (<tr key={r}><td>{r}</td><td>{y}</td><td>{t}</td></tr>))}
              </tbody>
            </table>
          </section>
        </div>

        <footer className={s.foot}>
          <span>Page 1 of 1. There is no page 2.</span>
          <a href="mailto:sedero.moshe@gmail.com">Contact the manufacturer</a>
        </footer>
        <span className={s.stamp} aria-hidden>FLIGHT<br />PROVEN</span>
      </article>
    </main>
  )
}
