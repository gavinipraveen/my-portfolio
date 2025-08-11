import React, { useEffect } from "react";

type Project = {
  id: string;
  title: string;
  org: string;
  impact: string;
  stack: string[];
};

export default function CaseModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  // close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!project) return null;

  const pipeline = project.stack.slice(0, 6); // show first few as a flow

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal__head">
          <div className="modal__title">
            <span className="chip chip--ghost">CASE FILE</span>
            <h3>{project.title}</h3>
            <div className="modal__org">{project.org}</div>
          </div>
          <button className="modal__close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="modal__body">
          <p className="modal__impact">{project.impact}</p>

          <div className="modal__section">
            <div className="modal__sectionTitle">Pipeline Sketch</div>
            <div className="flow">
              {pipeline.map((s, i) => (
                <React.Fragment key={i}>
                  <div className="flow__node">{s}</div>
                  {i < pipeline.length - 1 && <div className="flow__arrow" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="modal__section">
            <div className="modal__sectionTitle">Stack</div>
            <div className="modal__tags">
              {project.stack.map((t, i) => (
                <span key={i} className="chip">{t}</span>
              ))}
            </div>
          </div>

          <div className="modal__footer">
            <button className="btn btn--ghost" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}