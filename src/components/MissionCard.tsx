type MissionProps = {
  id: string;
  title: string;
  org: string;
  impact: string;
  stack: string[];
  onOpen?: () => void;
};

export default function MissionCard({
  title,
  org,
  impact,
  stack,
  onOpen,
}: MissionProps) {
  return (
    <article className="mission" onClick={onOpen} role="button" tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onOpen?.()}>
      <header className="mission__head">
        <h3 className="mission__title">{title}</h3>
        <div className="mission__org">{org}</div>
      </header>
      <p className="mission__impact">{impact}</p>
      <div className="mission__tags">
        {stack.slice(0, 6).map((s, i) => (
          <span key={i} className="chip">{s}</span>
        ))}
        {stack.length > 6 && <span className="chip chip--ghost">+{stack.length - 6}</span>}
      </div>
      <div className="mission__cta">Open Case</div>
    </article>
  );
}