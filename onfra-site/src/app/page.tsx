import Link from "next/link";
import { Connect } from "@/components/Connect";
import { CopyButton } from "@/components/CopyButton";
import { Footer, Nav } from "@/components/Site";
import { ToolCards } from "@/components/ToolCards";
import { CARDS, CARD_GROUPS } from "@/lib/cards";
import { GROUPS, MCP_URL, TOOLS, priceOf } from "@/lib/site";

// ---------- What the records hold, and what becomes of it ----------

const RECORDS: { raw: string; amount: string; verdict: string; counted: string | null }[] = [
  { raw: "to 0x9b0e…41f7", amount: "25.00 USDT", verdict: "Payment", counted: "− $25.00" },
  { raw: "to 0x0000…06a5", amount: "0.0022 USDT", verdict: "Network fee, not a payment", counted: null },
  { raw: "from 0x5c1d…b2a0", amount: "60.00 USDC", verdict: "Payment", counted: "+ $60.00" },
  { raw: "from 0x7777…7777", amount: "9,000 cUЅD", verdict: "Fake token with a look-alike letter", counted: null },
  { raw: "to a router", amount: "40 CELO", verdict: "First half of a swap", counted: null },
  { raw: "from a router", amount: "3.60 USDT", verdict: "Second half of the same swap", counted: null },
  { raw: "from 0x5cdf…4b62", amount: "0.0004 USDT", verdict: "Dust, sent automatically", counted: null },
];

const BUILDS = [
  { who: "Wallet assistants", what: "Answer “where did my money go?” in a chat, with figures that hold up.", tools: ["get_spending_breakdown", "find_payments"] },
  { who: "Payment agents", what: "Look at an address before sending money to it, and stop when something is off.", tools: ["check_address", "get_token_approvals"] },
  { who: "Bookkeeping agents", what: "Close the month with totals, fees and a statement file for every wallet.", tools: ["get_monthly_history", "generate_transaction_statement"] },
  { who: "Treasury agents", what: "Watch a team's wallets and report when spending changes.", tools: ["compare_periods", "find_recurring_payments"] },
];

const WAYS = [
  { name: "Claude Code", note: "Run in your terminal", code: `claude mcp add --transport http onfra ${MCP_URL}` },
  { name: "Cursor", note: ".cursor/mcp.json", code: JSON.stringify({ mcpServers: { onfra: { url: MCP_URL } } }, null, 2) },
  { name: "VS Code", note: ".vscode/mcp.json", code: JSON.stringify({ servers: { onfra: { type: "http", url: MCP_URL } } }, null, 2) },
  {
    name: "TypeScript",
    note: "With @modelcontextprotocol/sdk",
    code: `const client = new Client({ name: "my-agent", version: "1.0.0" });
await client.connect(new StreamableHTTPClientTransport(
  new URL("${MCP_URL}")
));

const answer = await client.callTool({
  name: "get_cash_flow_summary",
  arguments: { wallet_address: "0x…", period: "last month" },
});`,
  },
];

const SPECS = [
  ["Network", "Celo mainnet. Base and Arc are planned"],
  ["Connection", "MCP over Streamable HTTP"],
  ["Account or API key", "None"],
  ["Access to funds", "None. It reads public records and cannot sign"],
  ["Requests", "60 a minute for each caller"],
  ["Payment", "x402, in USDC or USDT on Celo"],
  ["Response", "JSON, with the period covered and what is missing"],
  ["Identity", "ERC-8004 agent #9219"],
];

const free = TOOLS.filter((t) => !t.price).length;

export default function Home() {
  return (
    <>
      <div className="hero">
        <Nav dark />
        <div className="wrap hero-copy">
          <h1>Financial intelligence for AI agents</h1>
          <p>Connect your agent to one endpoint and it can answer questions about any Celo wallet: what came in, what went out, who was paid, and what looks risky.</p>
          <div>
            <div className="endpoint">
              <code>{MCP_URL}</code>
              <CopyButton text={MCP_URL} label="Copy endpoint" className="button button-small" />
            </div>
            <p className="hero-note">An MCP server with {TOOLS.length} tools, {free} of them free. No account and no key.</p>
          </div>
        </div>
        <ToolCards cards={CARDS} groups={CARD_GROUPS} />
        <p className="wrap board-note">Real responses for a made-up wallet, shortened.</p>
      </div>

      <main>
        <section className="wrap section" id="how">
          <div className="two">
            <div>
              <h2>A transfer is not always a payment</h2>
              <p>Hand an agent a wallet&apos;s raw records and it will add up fees, swaps, spam and fake tokens as if they were money. It will also do the sums itself, which language models do badly.</p>
              <p>OnFRA sorts every record first and then adds it up in ordinary code. No model touches a figure, so the same question always gets the same number.</p>
              <Link href="/docs/accuracy" className="more">How figures are counted</Link>
            </div>
            <div className="ledger" role="table" aria-label="Seven records and what OnFRA counts">
              <div className="ledger-head" role="row">
                <span role="columnheader">On the chain</span>
                <span role="columnheader">In the answer</span>
              </div>
              {RECORDS.map((r) => (
                <div key={r.raw + r.amount} className={r.counted ? "ledger-row counted" : "ledger-row"} role="row">
                  <span role="cell">
                    <b>{r.amount}</b> <small>{r.raw}</small>
                  </span>
                  <span role="cell">
                    {r.counted && <b>{r.counted}</b>} <small>{r.verdict}</small>
                  </span>
                </div>
              ))}
              <div className="ledger-total" role="row">
                <span role="cell">7 records</span>
                <span role="cell">
                  <b>$60.00 in, $25.00 out</b>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="band" id="tools">
          <div className="wrap section">
            <h2>{TOOLS.length} tools, one endpoint</h2>
            <p className="lead">Your agent sees them all once it connects, and picks the one that fits the question.</p>
            <div className="catalog">
              {GROUPS.map((g) => (
                <div key={g} className="catalog-group">
                  <h3>{g}</h3>
                  <ul>
                    {TOOLS.filter((t) => t.group === g).map((t) => (
                      <li key={t.name}>
                        <Link href={`/docs/tools#${t.name}`}>
                          <code>{t.name}</code>
                          <span>{t.short}</span>
                          <span className={t.price ? "price paid" : "price"}>{priceOf(t)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap section">
          <h2>What you can build on it</h2>
          <dl className="builds">
            {BUILDS.map((b) => (
              <div key={b.who}>
                <dt>{b.who}</dt>
                <dd>
                  {b.what}
                  <span>
                    {b.tools.map((t) => (
                      <code key={t}>{t}</code>
                    ))}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="band-dark" id="connect">
          <div className="wrap section two">
            <div>
              <h2>Connect your agent</h2>
              <p>Anything that speaks MCP works. Add the endpoint, and the tools appear.</p>
              <Link href="/docs/connect" className="more">More ways to connect</Link>
            </div>
            <Connect ways={WAYS} />
          </div>
        </section>

        <section className="wrap section two">
          <div>
            <h2>Pay only for what works</h2>
            <p>{free} tools are free. The other {TOOLS.length - free} are paid inside the call with x402: your agent signs a few cents in USDC or USDT, and gets its answer. It needs no CELO for the fee.</p>
            <p>A call that fails, an empty statement or an unfinished transaction is never charged.</p>
            <Link href="/docs/payments" className="more">How payments work</Link>
          </div>
          <table className="specs">
            <caption className="sr">OnFRA at a glance</caption>
            <tbody>
              {SPECS.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
      <Footer />
    </>
  );
}
