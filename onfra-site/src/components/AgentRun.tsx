"use client";

import { useEffect, useRef, useState } from "react";
import type { Run } from "@/lib/runs";

/** An agent at work, one line at a time. Starts when it comes into view. */
export function AgentRun({ runs }: { runs: Run[] }) {
  const [open, setOpen] = useState(0);
  const [take, setTake] = useState(0);
  const [seen, setSeen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!panel.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.35 });
    io.observe(panel.current);
    return () => io.disconnect();
  }, []);
  const run = runs[open];
  let i = 0;
  const step = () => ({ "--i": i++ }) as React.CSSProperties;
  return (
    <div className="runs">
      <ul className="runs-list">
        {runs.map((r, n) => (
          <li key={r.who}>
            <button
              type="button"
              aria-pressed={n === open}
              onClick={() => {
                setOpen(n);
                setTake((t) => t + 1);
              }}
            >
              <b>{r.who}</b>
              <span>{r.job}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="run" ref={panel}>
        <div className={seen ? "run-log run-go" : "run-log"} key={`${open}-${take}`}>
          <p className="run-ask" style={step()}>
            {run.ask}
          </p>
          {run.calls.map((c) => (
            <div key={c.tool} className="run-call">
              <p style={step()}>
                <code>
                  <b>{c.tool}</b>({"{ "}
                  {c.args}
                  {" }"})
                </code>
                {c.price > 0 && <span className="tag tag-paid">paid ${c.price.toFixed(2)}</span>}
              </p>
              <ul style={step()}>
                {c.got.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className="run-reply" style={step()}>
            {run.reply}
          </p>
        </div>
        <div className="run-foot">
          <p>Sample run. The figures are real tool responses for a made-up wallet.</p>
          <button type="button" className="copy" onClick={() => setTake((t) => t + 1)}>
            Replay
          </button>
        </div>
      </div>
    </div>
  );
}
