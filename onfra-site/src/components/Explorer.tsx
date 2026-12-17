"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { JsonView } from "@/components/JsonView";
import { callTool, requestFor, type Reply } from "@/lib/call";
import { MCP_URL, priceOf, type Param, type Tool } from "@/lib/site";

const ADDRESS = /^0x[0-9a-fA-F]{40}$/;
const HASH = /^0x[0-9a-fA-F]{64}$/;
/** Kept when someone moves to another tool. */
const SHARED = ["wallet_address", "address", "transaction_hash"];
const choices = (p: Param) => (p.type.includes("|") ? p.type.split("|").map((s) => s.trim().replace(/"/g, "")) : null);
const keyOf = (tool: Tool, p: Param) => (SHARED.includes(p.name) ? p.name : `${tool.name}.${p.name}`);

/** What the typed values mean, or what is wrong with them. */
function read(tool: Tool, typed: Record<string, string>) {
  const args: Record<string, unknown> = {};
  let wrong: { name: string; message: string } | null = null;
  for (const p of tool.params) {
    const v = (typed[keyOf(tool, p)] ?? "").trim();
    const isAddress = p.name.endsWith("address");
    if (!v) {
      if (p.required) wrong ??= { name: p.name, message: isAddress ? "Paste a Celo address first." : p.name === "transaction_hash" ? "Paste a transaction hash first." : "Fill this in first." };
      continue;
    }
    if (isAddress && !ADDRESS.test(v)) wrong ??= { name: p.name, message: "An address is 0x and 40 characters." };
    if (p.name === "transaction_hash" && !HASH.test(v)) wrong ??= { name: p.name, message: "A hash is 0x and 64 characters." };
    args[p.name] = p.type === "boolean" ? v === "true" : p.type === "integer" || p.type === "number" ? Number(v) : v;
  }
  return { args, wrong };
}

export function Explorer({ tools, groups }: { tools: Tool[]; groups: readonly string[] }) {
  const [name, setName] = useState(() => tools.find((t) => t.group === groups[0])!.name);
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [reply, setReply] = useState<Reply | null>(null);
  const [running, setRunning] = useState(false);
  const [slow, setSlow] = useState(false);
  const [problem, setProblem] = useState<{ name: string; message: string } | null>(null);
  const job = useRef<AbortController | null>(null);
  const detail = useRef<HTMLDivElement>(null);

  const tool = tools.find((t) => t.name === name) ?? tools[0];
  const { args, wrong } = useMemo(() => read(tool, typed), [tool, typed]);
  // The sample fills what has not been typed yet, so the request is always a complete one.
  const missing = tool.params.some((p) => p.required && !(p.name in args));
  const request = requestFor(tool.name, missing ? { ...tool.exampleInput, ...args } : args);

  useEffect(() => () => job.current?.abort(), []);
  useEffect(() => {
    if (!running) return setSlow(false);
    const t = setTimeout(() => setSlow(true), 5000);
    return () => clearTimeout(t);
  }, [running]);

  const stop = () => {
    job.current?.abort();
    job.current = null;
    setRunning(false);
    setReply(null);
    setProblem(null);
  };
  const pick = (t: Tool) => {
    stop();
    setName(t.name);
    if (window.matchMedia("(max-width: 900px)").matches) detail.current?.scrollIntoView({ block: "start" });
  };
  const run = async () => {
    if (wrong) {
      setProblem(wrong);
      document.getElementById(`in-${wrong.name}`)?.focus();
      return;
    }
    stop();
    const mine = new AbortController();
    job.current = mine;
    setRunning(true);
    const answer = await callTool(tool.name, args, AbortSignal.any([mine.signal, AbortSignal.timeout(60_000)]));
    if (job.current !== mine) return;
    setReply(answer);
    setRunning(false);
  };

  const status = running
    ? slow
      ? "Still reading the chain. A wallet's first call can take 20 seconds."
      : "Calling the endpoint"
    : !reply
      ? "Sample response, for a made-up wallet"
      : reply.kind === "answer"
        ? `Live response in ${Math.max(0.1, reply.ms / 1000).toFixed(1)} s`
        : reply.kind === "price"
          ? "Live response: the price. Nothing was charged"
          : "No result";

  return (
    <div className="explorer">
      <div className="explorer-list" role="group" aria-label="Tools">
        {groups.map((g) => (
          <div key={g}>
            <h3>{g}</h3>
            <ul>
              {tools
                .filter((t) => t.group === g)
                .map((t) => (
                  <li key={t.name}>
                    <button type="button" aria-pressed={t.name === tool.name} onClick={() => pick(t)}>
                      {t.title}
                      {t.price > 0 && <span>{priceOf(t)}</span>}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="panel" ref={detail}>
        <div className="tool-head">
          <div>
            <h3>{tool.title}</h3>
            <code>{tool.name}</code>
          </div>
          <span className={tool.price ? "tag tag-paid" : "tag"}>{tool.price ? `${priceOf(tool)} a call` : "Free"}</span>
        </div>
        <p className="tool-about">{tool.description}</p>

        <form
          className="inputs"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            void run();
          }}
        >
          {tool.params.map((p) => {
            const key = keyOf(tool, p);
            const options = p.type === "boolean" ? ["true", "false"] : choices(p);
            const bad = problem?.name === p.name;
            const common = {
              id: `in-${p.name}`,
              value: typed[key] ?? "",
              "aria-invalid": bad || undefined,
              "aria-describedby": `about-${p.name}`,
              onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
                const v = e.target.value;
                setProblem(null);
                setTyped((t) => ({ ...t, [key]: v }));
              },
            };
            return (
              <div key={p.name} className={p.required ? "input input-wide" : "input"}>
                <label htmlFor={`in-${p.name}`}>
                  <code>{p.name}</code>
                  <small>{p.required ? "required" : "optional"}</small>
                </label>
                <div>
                  {options ? (
                    <select {...common}>
                      <option value="">{String(p.default ?? "not set")}</option>
                      {options.filter((o) => o !== String(p.default)).map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      {...common}
                      type="text"
                      inputMode={p.type === "integer" ? "numeric" : p.type === "number" ? "decimal" : undefined}
                      placeholder={p.default !== undefined ? String(p.default) : p.name.endsWith("address") || p.name.endsWith("hash") ? "0x…" : p.name.includes("period") ? "last month" : ""}
                      autoComplete="off"
                      autoCapitalize="off"
                      spellCheck={false}
                    />
                  )}
                  <small id={`about-${p.name}`} className={bad ? "bad" : undefined} role={bad ? "alert" : undefined}>
                    {bad ? problem.message : p.description}
                  </small>
                </div>
              </div>
            );
          })}
          <div className="inputs-foot">
            <button type="submit" className="button" disabled={running}>
              {running ? "Running" : "Run live"}
            </button>
            <p>{tool.price ? "Without a payment, a paid tool answers with its price." : "Calls the real endpoint from your browser. No wallet to connect."}</p>
          </div>
        </form>

        <div className="io">
          <div className="code">
            <div className="code-top">
              <span>Request</span>
              <CopyButton
                label="Copy as curl"
                text={`curl ${MCP_URL} \\\n  -H "content-type: application/json" \\\n  -H "accept: application/json, text/event-stream" \\\n  -d '${JSON.stringify(request).replace(/'/g, "'\\''")}'`}
              />
            </div>
            <pre tabIndex={0} aria-label="Request">
              <JsonView value={request} />
            </pre>
          </div>
          <div className={`code code-out${running ? " code-busy" : ""}${reply && reply.kind !== "problem" ? " code-live" : ""}`}>
            <div className="code-top">
              <span role="status">{status}</span>
              {reply && (
                <button type="button" className="copy" onClick={() => setReply(null)}>
                  Show sample
                </button>
              )}
            </div>
            <pre tabIndex={0} aria-label="Response">{reply?.kind === "problem" ? reply.message : <JsonView value={reply ? reply.data : tool.example} />}</pre>
          </div>
        </div>
        <Link href={`/docs/tools#${tool.name}`} className="more">
          {tool.name} in the docs
        </Link>
      </div>
    </div>
  );
}
