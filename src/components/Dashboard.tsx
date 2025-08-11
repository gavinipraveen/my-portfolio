// src/components/Dashboard.tsx
import { useState } from "react";
import MissionCard from "./MissionCard";
import KPICard from "./KPICard";
import Timeline from "./Timeline";
import CaseModal from "./CaseModal";
import { projects, stack, kpis, experience, certifications } from "../resumeData";

export default function Dashboard() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const activeProject = projects.find((p) => p.id === activeProjectId) || null;

  return (
    <div className="dash">
      {/* Header */}
      <header className="dash__header">
        <div>
          <h1 className="dash__title">MISSION CONTROL</h1>
        <p className="dash__subtitle">Agent: SIVA SAI GAVINI • Access: OMEGA</p>
        </div>
        <div className="dash__cta">
          <a className="btn" href="https://www.linkedin.com/in/bala1122" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn btn--ghost" href="https://github.com/gavinipraveen" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </header>

      {/* KPI Row (full width) */}
      <section className="kpi-row tile--full">
        {kpis.map((k, i) => (
          <KPICard key={i} {...k} />
        ))}
      </section>

      <main className="grid">
        {/* Projects — full width */}
        <section className="tile tile--full">
          <div className="tile__head">Operations (Projects)</div>
          <div className="tile__body tile__list">
            {projects.map((p) => (
              <MissionCard key={p.id} {...p} onOpen={() => setActiveProjectId(p.id)} />
            ))}
          </div>
        </section>

        {/* Experience — full width */}
        <section className="tile tile--full">
          <div className="tile__head">Clearance History (Experience)</div>
          <div className="tile__body">
            <Timeline items={experience} />
          </div>
        </section>

        {/* Tech Stack — full width */}
        <section className="tile tile--full">
          <div className="tile__head">Arsenal (Tech Stack)</div>
          <div className="tile__body badges">
            {stack.map((s, i) => (
              <span key={i} className="badge">
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* Credentials — full width */}
        <section className="tile tile--full">
          <div className="tile__head">Credentials &amp; Access</div>
          <div
            className="tile__body"
            style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}
          >
            {certifications.map((c) => (
              <span key={c.id} className="chip" title={c.org}>
                ✅ {c.name}
              </span>
            ))}
            <div style={{ marginLeft: "auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
              <a className="btn" href="/resume.pdf" download>
                ⬇️ Resume
              </a>
              <a className="btn btn--ghost" href="mailto:sivasaigavini@gmail.com">
                ✉️ Contact
              </a>
            </div>
          </div>
        </section>

        {/* Live Console — full width (kept for content density) */}
        <section className="tile tile--full">
          <div className="tile__head">Live Console</div>
          <div className="tile__body console">
            &gt; tail -f /var/log/agent/ops.log
            <br />
            [OK] EMR spot optimization saved ~20% this cycle
            <br />
            [OK] HIPAA &amp; PCI checks: pass (KMS, TLS, IAM FGAC)
            <br />
            [OK] Airflow DAGs: 28/28 succeeded
            <br />
            [OK] Redshift Spectrum queries under SLO
            <br />
          </div>
        </section>
      </main>

      {/* Bottom stock-style ticker strip (fixed) */}
      <div className="tickerBar" role="log" aria-label="Live console ticker">
        <div className="tickerBar__inner" style={{ animationDuration: "22s" }}>
          <span className="tickerBar__chunk">
            &gt; EMR spot optimization saved ~20% this cycle
          </span>
          <span className="tickerBar__chunk">
            &gt; HIPAA &amp; PCI checks: pass (KMS, TLS, IAM FGAC)
          </span>
          <span className="tickerBar__chunk">
            &gt; Airflow DAGs: 28/28 succeeded
          </span>
          <span className="tickerBar__chunk">
            &gt; Redshift Spectrum queries under SLO
          </span>
          <span className="tickerBar__chunk">
            &gt; Glue catalog sync complete
          </span>
          <span className="tickerBar__chunk">
            &gt; Spark Streaming latency p95 &lt; 500ms
          </span>

          {/* duplicate once for seamless loop */}
          <span className="tickerBar__chunk">
            &gt; EMR spot optimization saved ~20% this cycle
          </span>
          <span className="tickerBar__chunk">
            &gt; HIPAA &amp; PCI checks: pass (KMS, TLS, IAM FGAC)
          </span>
          <span className="tickerBar__chunk">
            &gt; Airflow DAGs: 28/28 succeeded
          </span>
          <span className="tickerBar__chunk">
            &gt; Redshift Spectrum queries under SLO
          </span>
          <span className="tickerBar__chunk">
            &gt; Glue catalog sync complete
          </span>
          <span className="tickerBar__chunk">
            &gt; Spark Streaming latency p95 &lt; 500ms
          </span>
        </div>
      </div>

      {/* Modal */}
      <CaseModal project={activeProject} onClose={() => setActiveProjectId(null)} />
    </div>
  );
}