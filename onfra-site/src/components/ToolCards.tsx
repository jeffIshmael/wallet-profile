"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Card } from "@/lib/cards";

const STAY_MS = 5200;

/**
 * The opening: one line leaves the endpoint and reaches every tool. A call travels along it and the answer comes back.
 * It moves from tool to tool until someone picks one.
 */
export function ToolCards({ cards, children }: { cards: Card[]; children: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [lines, setLines] = useState<string[]>([]);
  const [size, setSize] = useState([0, 0]);
  const held = useRef(false);

  const draw = useCallback(() => {
    const box = stage.current;
    const from = box?.querySelector<HTMLElement>(".endpoint");
    if (!box || !from || !list.current) return;
    const b = box.getBoundingClientRect();
    const f = from.getBoundingClientRect();
    const x0 = f.right - b.left;
    const y0 = f.top - b.top + f.height / 2;
    const knot = x0 + 44;
    setSize([b.width, b.height]);
    setLines(
      [...list.current.querySelectorAll<HTMLElement>("button")].map((el) => {
        const r = el.getBoundingClientRect();
        const x1 = r.left - b.left;
        const y1 = r.top - b.top + r.height / 2;
        const bend = (x1 - knot) * 0.55;
        return `M${x0} ${y0}H${knot}C${knot + bend} ${y0} ${x1 - bend} ${y1} ${x1} ${y1}`;
      }),
    );
  }, []);

  useEffect(() => {
    draw();
    const ro = new ResizeObserver(draw);
    if (stage.current) ro.observe(stage.current);
    document.fonts?.ready.then(draw);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    return () => ro.disconnect();
  }, [draw]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      const seen = (stage.current?.getBoundingClientRect().bottom ?? 0) > 120;
      // Steps of seven reach every one of the 18 tools, and change category each time.
      if (!held.current && seen && !document.hidden) setActive((a) => (a + 7) % cards.length);
    }, STAY_MS);
    return () => clearInterval(t);
  }, [playing, cards.length]);

  // Where the tools scroll sideways, the current one is kept in view.
  useEffect(() => {
    const el = list.current;
    const on = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (el && on && el.scrollWidth > el.clientWidth) el.scrollTo({ left: on.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  const card = cards[active];
  return (
    <div
      onMouseEnter={() => (held.current = true)}
      onMouseLeave={() => (held.current = false)}
      onFocus={() => (held.current = true)}
      onBlur={() => (held.current = false)}
    >
      <div className="wrap board" ref={stage}>
        <svg className="board-lines" viewBox={`0 0 ${size[0]} ${size[1]}`} aria-hidden="true">
          {lines.map((d, i) => (
            <path key={i} d={d} />
          ))}
          {lines[active] && (
            <g key={active}>
              <path d={lines[active]} className="line-on" />
              <path d={lines[active]} className="pulse" pathLength={1} />
              <path d={lines[active]} className="pulse pulse-back" pathLength={1} />
            </g>
          )}
        </svg>
        <div className="board-copy">{children}</div>
        <ul className="board-tools" ref={list} aria-label="Tools. Pick one to see a call.">
          {cards.map((c, i) => (
            <li key={c.name} className={i > 0 && cards[i - 1].group !== c.group ? "starts" : undefined}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setPlaying(false);
                  setActive(i);
                }}
              >
                <code>{c.name}</code>
                {c.paid && <span>{c.price.split(" ")[0]}</span>}
              </button>
              {(i === 0 || cards[i - 1].group !== c.group) && <span className="board-group">{c.group}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap">
        <div className="call" key={active}>
          <div>
            <h2>Someone asks</h2>
            <p className="call-ask">{card.ask}</p>
          </div>
          <div>
            <h2>Your agent calls</h2>
            <p className="call-code">
              <code>
                <b>{card.name}</b>({"{ "}
                {card.sends}
                {" }"})
              </code>
            </p>
          </div>
          <div className="call-back">
            <h2>OnFRA returns</h2>
            <dl>
              {card.returns.map(([k, v], i) => (
                <div key={k} style={{ "--i": i } as React.CSSProperties}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="call-foot">
          <p>Sample wallet. The answers are real tool responses, shortened.</p>
          <button type="button" onClick={() => setPlaying(!playing)}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
    </div>
  );
}
