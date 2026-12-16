"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";

export function Connect({ ways }: { ways: { name: string; note: string; code: string }[] }) {
  const [open, setOpen] = useState(0);
  const way = ways[open];
  return (
    <div className="connect">
      <div className="tabs" role="tablist" aria-label="Where your agent runs">
        {ways.map((w, i) => (
          <button
            key={w.name}
            type="button"
            role="tab"
            id={`way-${i}`}
            aria-selected={i === open}
            aria-controls="way-panel"
            tabIndex={i === open ? 0 : -1}
            onClick={() => setOpen(i)}
            onKeyDown={(e) => {
              const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!step) return;
              const next = (i + step + ways.length) % ways.length;
              setOpen(next);
              document.getElementById(`way-${next}`)?.focus();
            }}
          >
            {w.name}
          </button>
        ))}
      </div>
      <div className="code" role="tabpanel" id="way-panel" aria-labelledby={`way-${open}`}>
        <div className="code-top">
          <span>{way.note}</span>
          <CopyButton text={way.code} />
        </div>
        <pre tabIndex={0}>{way.code}</pre>
      </div>
    </div>
  );
}
