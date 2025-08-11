import React, { useEffect, useMemo, useRef, useState } from "react";

type BootIntroProps = { onFinish?: () => void };

// --- knobs you can tweak ---
const CHAR_SPEED = 18;         // ms per character
const LINE_PAUSE = 320;        // ms after each line
const END_HOLD = 700;          // ms before onFinish
const SCRAMBLE_TAIL = 4;       // scramble last N chars while typing
const BLIP_SOUND = true;       // set false to mute

// simple WebAudio blip (no asset needed)
function useBlip() {
  const ctxRef = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!BLIP_SOUND) return;
    try {
      ctxRef.current = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
    } catch {}
  }, []);
  return () => {
    if (!BLIP_SOUND || !ctxRef.current) return;
    const ctx = ctxRef.current;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = 650 + Math.random() * 80;
    g.gain.value = 0.025;
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.04);
  };
}

const RAND_CHARS = "░█▓▒/\\|_-~<>*+#$%@";

export default function BootIntro({ onFinish }: BootIntroProps) {
  const lines = useMemo(
    () => [
      "[SECURE DATA OPS NETWORK]",
      "↳ Negotiating cipher suite… TLS1.3/AES-256-GCM",
      "↳ Initializing secure channel…",
      "↳ Authenticating credentials…",
      "Agent: SIVA SAI GAVINI",
      "Rank: Senior Software Engineer",
      "Active Service: 8 Years",
      "Specialization: Real-Time Data Systems | Cloud | DevOps | AI Pipelines",
      "Clearance: LEVEL OMEGA — Authorized",
      "Mission Status: STANDBY",
      "",
      "checksums:82235c8–8609d488–0432  bcc153e8–3b262740–d787  310ccedb–6d6fa36c–a418  f76cd522–c6ed58d8–2f05",
      "",
      "Decrypting payload…",
    ],
    []
  );

  const [typed, setTyped] = useState<string[]>([""]);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [percent, setPercent] = useState(0);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const blip = useBlip();

  // init typed array to line count
  useEffect(() => {
    setTyped(Array.from({ length: lines.length }, () => ""));
  }, [lines.length]);

  // typewriter + scramble tail
  useEffect(() => {
    if (lineIdx >= lines.length) return;

    const full = lines[lineIdx] ?? "";
    const doneLine = charIdx > full.length;

    if (doneLine) {
      const pause = setTimeout(() => {
        setLineIdx((i) => i + 1);
        setCharIdx(0);
      }, LINE_PAUSE);
      return () => clearTimeout(pause);
    }

    const t = setTimeout(() => {
      const visible = full.slice(0, Math.min(charIdx, full.length));
      const scrambleCount = Math.min(SCRAMBLE_TAIL, Math.max(0, visible.length));
      const solid = visible.slice(0, visible.length - scrambleCount);
      const scrambled = Array.from({ length: scrambleCount })
        .map(() => RAND_CHARS[Math.floor(Math.random() * RAND_CHARS.length)])
        .join("");

      setTyped((prev) => {
        const copy = [...prev];
        copy[lineIdx] = charIdx >= full.length ? full : solid + scrambled;
        return copy;
      });

      if (charIdx <= full.length) blip();

      setCharIdx((c) => c + 1);

      const lineProgress =
        (lineIdx +
          Math.min(charIdx, full.length) / (full.length || 1)) / lines.length;
      setPercent(Math.min(99, Math.floor(lineProgress * 100)));
    }, CHAR_SPEED);

    return () => clearTimeout(t);
  }, [charIdx, lineIdx, lines, blip]);

  // snap to real text when line completes
  useEffect(() => {
    const full = lines[lineIdx] ?? "";
    if (charIdx === full.length + 1) {
      setTyped((prev) => {
        const copy = [...prev];
        copy[lineIdx] = full;
        return copy;
      });
    }
  }, [charIdx, lineIdx, lines]);

  // finish sequence
  useEffect(() => {
    if (lineIdx >= lines.length) {
      setPercent(100);
      document.body.classList.add("flicker");
      const f1 = setTimeout(() => document.body.classList.remove("flicker"), 120);
      const done = setTimeout(() => onFinish?.(), END_HOLD);
      return () => {
        clearTimeout(done);
        clearTimeout(f1);
      };
    }
  }, [lineIdx, lines.length, onFinish]);

  // screen flicker around 30% and 70%
  useEffect(() => {
    if (percent === 30 || percent === 70) {
      document.body.classList.add("flicker");
      const t = setTimeout(() => document.body.classList.remove("flicker"), 120);
      return () => clearTimeout(t);
    }
  }, [percent]);

  // mouse tilt
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const handle = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      const max = 6;
      el.style.setProperty("--tiltX", `${-max * dy}deg`);
      el.style.setProperty("--tiltY", `${max * dx}deg`);
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return (
    <div className="boot-screen crt-overlay">
      {/* particles are handled globally by <BackgroundCanvas /> in App.tsx */}

      <div className="vignette" />

      <div className="holo-panel" ref={panelRef} aria-live="polite">
        <div className="panel-header">
          <div className="glitch" data-text="AGENT DOSSIER // ACCESS: OMEGA">
            AGENT DOSSIER // ACCESS: OMEGA
          </div>
          <div className="leds">
            <span className="led red" />
            <span className="led yellow" />
            <span className="led green" />
          </div>
        </div>

        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />

        <div className="panel-body">
          <pre className="mono" aria-label="Boot log">
            {typed.map((l, i) => (i === typed.length - 1 ? `${l}` : `${l}\n`))}
          </pre>

          <div className="progress" aria-label="Decryption progress">
            <div className="bar">
              <div className="fill" style={{ width: `${percent}%` }} />
              <div className="sweep" />
            </div>
            <div className="pct">{percent}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}