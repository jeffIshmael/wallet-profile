import toolData from "./tools.json";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.onfra.xyz").replace(/\/$/, "");
/** Where the agent runs. Set NEXT_PUBLIC_MCP_URL when it moves to its own domain. */
export const MCP_URL = process.env.NEXT_PUBLIC_MCP_URL || "https://onfra-agent.onrender.com/mcp";
/** Put the repository's address here once it is public. The footer shows the link when this is filled. */
export const GITHUB_URL: string = "";
export const SCAN_URL = "https://8004scan.io/agents/celo/9219";

export interface Param {
  name: string;
  type: string;
  required: boolean;
  default?: unknown;
  description: string;
}
export interface Tool {
  name: string;
  title: string;
  group: string;
  /** One short line, for lists. */
  short: string;
  /** What someone would ask an agent that has this tool. */
  ask: string;
  description: string;
  price: number;
  params: Param[];
  exampleInput: Record<string, unknown>;
  example: Record<string, unknown>;
}
/** Made from the agent's own code, so the site cannot promise a tool that does not exist. */
export const TOOLS = toolData as unknown as Tool[];
export const GROUPS = ["Payments", "Cash flow", "Wallet profile", "Tokens", "Safety"] as const;
export const priceOf = (t: Tool) => (t.price ? `$${t.price.toFixed(2)}` : "Free");

export const DOCS = [
  { slug: "", title: "Start here" },
  { slug: "connect", title: "Connect your agent" },
  { slug: "tools", title: "Tools" },
  { slug: "payments", title: "Payments" },
  { slug: "accuracy", title: "How figures are counted" },
  { slug: "limits", title: "Limits and errors" },
] as const;
