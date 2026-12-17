import { MCP_URL } from "./site";

export const requestFor = (name: string, args: Record<string, unknown>) => ({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } });

export type Reply =
  | { kind: "answer"; data: unknown; ms: number }
  /** A paid tool answered with its price. Nothing was taken. */
  | { kind: "price"; data: unknown; ms: number }
  | { kind: "problem"; message: string };

/** One call to the real endpoint, straight from the visitor's browser. */
export async function callTool(name: string, args: Record<string, unknown>, signal: AbortSignal): Promise<Reply> {
  const start = performance.now();
  try {
    const res = await fetch(MCP_URL, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify(requestFor(name, args)),
      signal,
    });
    const body = await res.text();
    const ms = performance.now() - start;
    if (res.status === 429) return { kind: "problem", message: `Too many requests. Try again in ${res.headers.get("retry-after") ?? "a few"} seconds.` };
    // The answer comes as one event, or as plain JSON.
    const line = body.startsWith("{") ? body : (body.split("\n").findLast((l) => l.startsWith("data:")) ?? "").slice(5);
    const message = JSON.parse(line);
    const text: string | undefined = message.result?.content?.[0]?.text;
    if (message.error || text === undefined) return { kind: "problem", message: message.error?.message ?? "The endpoint sent an empty answer. Try again." };
    let data: unknown = null;
    try {
      data = JSON.parse(text);
    } catch {
      return { kind: "problem", message: text };
    }
    if (data && typeof data === "object" && "x402Version" in data) return { kind: "price", data, ms };
    return message.result.isError ? { kind: "problem", message: text } : { kind: "answer", data, ms };
  } catch {
    return { kind: "problem", message: "The endpoint didn't answer. Check your connection, then run it again." };
  }
}
