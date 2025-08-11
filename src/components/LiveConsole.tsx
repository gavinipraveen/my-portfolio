import { useEffect, useRef, useState } from "react";

const BASE = [
  "[OK] EMR spot optimization saved ~20% this cycle",
  "[OK] HIPAA & PCI checks: pass (KMS, TLS, IAM FGAC)",
  "[OK] Airflow DAGs: 28/28 succeeded",
  "[OK] Redshift Spectrum queries under SLO",
  "[INFO] Glue Data Catalog sync completed",
  "[INFO] Kafka topic lag within threshold",
  "[INFO] Spark job runtime down 18% after caching tweak",
];

export default function LiveConsole() {
  const [lines, setLines] = useState<string[]>([
    "> tail -f /var/log/agent/ops.log",
    ...BASE.slice(0, 4),
  ]);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      const ts = new Date().toISOString().split("T")[1].split(".")[0];
      const msg = BASE[Math.floor(Math.random() * BASE.length)];
      setLines((prev) => [...prev.slice(-80), `[${ts}] ${msg}`]);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!boxRef.current) return;
    boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [lines]);

  return (
    <div ref={boxRef} className="console console--live" aria-live="polite">
      {lines.map((l, i) => (
        <div key={i}>{l}</div>
      ))}
    </div>
  );
}