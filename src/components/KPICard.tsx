type KPICardProps = {
  label: string;
  value: string;
  hint?: string;
};

export default function KPICard({ label, value, hint }: KPICardProps) {
  return (
    <div className="kpi">
      <div className="kpi__value">{value}</div>
      <div className="kpi__label">{label}</div>
      {hint && <div className="kpi__hint">{hint}</div>}
    </div>
  );
}