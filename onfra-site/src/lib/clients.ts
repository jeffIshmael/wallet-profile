import { MCP_URL } from "./site";

export interface Way {
  name: string;
  /** Where the code goes. */
  note: string;
  code: string;
}

const json = (v: unknown) => JSON.stringify(v, null, 2);

/** Ways to connect. Each is the client's own documented form. */
export const WAYS: Way[] = [
  { name: "Claude Code", note: "Run in your terminal", code: `claude mcp add --transport http onfra ${MCP_URL}` },
  { name: "Codex", note: "Run in your terminal", code: `codex mcp add onfra --url ${MCP_URL}` },
  { name: "Gemini CLI", note: "Run in your terminal", code: `gemini mcp add --transport http onfra ${MCP_URL}` },
  { name: "Cursor", note: ".cursor/mcp.json", code: json({ mcpServers: { onfra: { url: MCP_URL } } }) },
  { name: "VS Code", note: ".vscode/mcp.json", code: json({ servers: { onfra: { type: "http", url: MCP_URL } } }) },
  {
    name: "TypeScript",
    note: "npm install @modelcontextprotocol/sdk",
    code: `import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const onfra = new Client({ name: "my-agent", version: "1.0.0" });
await onfra.connect(new StreamableHTTPClientTransport(new URL("${MCP_URL}")));

const result = await onfra.callTool({
  name: "get_cash_flow_summary",
  arguments: { wallet_address: "0x…", period: "last month" },
});`,
  },
  {
    name: "Python",
    note: "pip install mcp, version 2 or later",
    code: `from mcp import Client

async with Client("${MCP_URL}") as onfra:
    result = await onfra.call_tool(
        "get_cash_flow_summary",
        {"wallet_address": "0x…", "period": "last month"},
    )`,
  },
  {
    name: "curl",
    note: "No client needed",
    code: `curl ${MCP_URL} \\
  -H "content-type: application/json" \\
  -H "accept: application/json, text/event-stream" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'`,
  },
];
