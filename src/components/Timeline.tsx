type TimelineItem = {
  org: string;
  role: string;
  dates: string;
  bullets: string[];
  stack: string[];
};

export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="timeline">
      {items.map((it, idx) => (
        <li key={idx} className="timeline__item">
          <div className="timeline__dot" />
          <div className="timeline__card">
            <div className="timeline__head">
              <div className="timeline__org">{it.org}</div>
              <div className="timeline__dates">{it.dates}</div>
            </div>
            <div className="timeline__role">{it.role}</div>
            <ul className="timeline__bullets">
              {it.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <div className="timeline__tags">
              {it.stack.map((s, i) => (
                <span key={i} className="chip">{s}</span>
              ))}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}