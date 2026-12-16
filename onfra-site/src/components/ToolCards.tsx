"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Card } from "@/lib/cards";

const STAY_MS = 4200;

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl>
      {rows.map(([k, v], i) => (
        <div key={k} style={{ "--i": i } as React.CSSProperties}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Moves from card to card on its own until someone takes over. */
export function ToolCards({ cards, groups }: { cards: Card[]; groups: string[] }) {
  const track = useRef<HTMLUListElement>(null);
  const names = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const held = useRef(false);
  const seen = useRef(true);

  const go = useCallback((i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    setActive(i);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: card.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: still ? "auto" : "smooth" });
  }, []);

  // On a phone the group names scroll too, so the current one is kept in view.
  useEffect(() => {
    const on = names.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (on) names.current!.scrollTo({ left: on.offsetLeft - 60, behavior: "smooth" });
  }, [active]);

  const take = (i: number) => {
    setPlaying(false);
    go((i + cards.length) % cards.length);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (seen.current = e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      if (!held.current && seen.current && !document.hidden) go((active + 1) % cards.length);
    }, STAY_MS);
    return () => clearInterval(t);
  }, [playing, active, cards.length, go]);

  // A swipe or a sideways scroll takes over, and the card that lands in front lights up.
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const byHand = useRef(false);
  const hand = () => {
    byHand.current = true;
    setPlaying(false);
  };
  const onScroll = () => {
    if (!byHand.current) return;
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      const el = track.current;
      if (!el) return;
      byHand.current = false;
      const kids = [...el.children] as HTMLElement[];
      const at = el.scrollLeft + kids[0].offsetLeft;
      const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      setActive(end ? kids.length - 1 : kids.reduce((best, k, i) => (Math.abs(k.offsetLeft - at) < Math.abs(kids[best].offsetLeft - at) ? i : best), 0));
    }, 140);
  };

  return (
    <section className="show" aria-label={`The ${cards.length} tools, with an example of each`}>
      <div className="wrap show-bar">
        <div className="show-groups" ref={names}>
          {groups.map((g) => (
            <button key={g} type="button" aria-pressed={cards[active].group === g} onClick={() => take(cards.findIndex((c) => c.group === g))}>
              {g}
            </button>
          ))}
        </div>
        <div className="show-moves">
          <button type="button" className="show-step" aria-label="Previous tool" onClick={() => take(active - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{playing ? <path d="M9 6v12M15 6v12" /> : <path d="M8 5.5v13l10.5-6.5z" />}</svg>
          </button>
          <button type="button" className="show-step" aria-label="Next tool" onClick={() => take(active + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <ul
        ref={track}
        className="cards"
        tabIndex={0}
        aria-label="Tools"
        onScroll={onScroll}
        onTouchMove={hand}
        onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && hand()}
        onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          take(active + (e.key === "ArrowRight" ? 1 : -1));
        }}
        onMouseEnter={() => (held.current = true)}
        onMouseLeave={() => (held.current = false)}
        onFocus={() => (held.current = true)}
        onBlur={() => (held.current = false)}
      >
        {cards.map((c, i) => (
          <li key={c.name} className={i === active ? "card card-on" : "card"} onClick={() => i !== active && take(i)}>
            <div className="card-top">
              <h2>{c.title}</h2>
              <span className={c.paid ? "tag tag-paid" : "tag"}>{c.price}</span>
            </div>
            <code className="card-name">{c.name}</code>
            <p className="card-ask">“{c.ask}”</p>
            <div className="card-in">
              <h3>Your agent sends</h3>
              <Rows rows={c.sends} />
            </div>
            <div className="card-out">
              <h3>OnFRA returns</h3>
              <Rows rows={c.returns} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
