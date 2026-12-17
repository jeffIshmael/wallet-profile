import Link from "next/link";
import { AgentRun } from "@/components/AgentRun";
import { Connect } from "@/components/Connect";
import { CopyButton } from "@/components/CopyButton";
import { Explorer } from "@/components/Explorer";
import { Footer, Nav } from "@/components/Site";
import { ToolCards } from "@/components/ToolCards";
import { CARDS, CARD_GROUPS } from "@/lib/cards";
import { WAYS } from "@/lib/clients";
import { RUNS } from "@/lib/runs";
import { MCP_URL, SCAN_URL, TOOLS, priceOf } from "@/lib/site";

// What the records hold, and what becomes of it.
const RECORDS: { raw: string; amount: string; verdict: string; counted: string | null }[] = [
  { raw: "to 0x9b0e…41f7", amount: "25.00 USDT", verdict: "Payment", counted: "− $25.00" },
  { raw: "to 0x0000…06a5", amount: "0.0022 USDT", verdict: "Network fee, not a payment", counted: null },
  { raw: "from 0x5c1d…b2a0", amount: "60.00 USDC", verdict: "Payment", counted: "+ $60.00" },
  { raw: "from 0x7777…7777", amount: "9,000 cUЅD", verdict: "Fake token with a look-alike letter", counted: null },
  { raw: "to a router", amount: "40 CELO", verdict: "First half of a swap", counted: null },
  { raw: "from a router", amount: "3.60 USDT", verdict: "Second half of the same swap", counted: null },
  { raw: "from 0x5cdf…4b62", amount: "0.0004 USDT", verdict: "Dust, sent automatically", counted: null },
];

/** Who does what. The split is what makes it safe to hand to an agent. */
const SIDES = [
  { name: "Your agent", link: "MCP over HTTP", has: ["Your model, prompts and users", "Its own wallet and keys", "Every action, such as sending money"] },
  { name: "OnFRA", link: "Public records", has: ["Reads the wallet's history", "Sorts payments from fees, swaps, dust and fake tokens", "Adds it up in code, never in a model", "Answers in JSON, and says what is missing"] },
  { name: "Celo", link: null, has: ["Transfers and fees", "Balances and permissions", "Open to anyone, read only"] },
];

const SPECS = [
  ["Network", "Celo mainnet"],
  ["Connection", "MCP over Streamable HTTP"],
  ["Account or API key", "None"],
  ["Private key", "Never asked for. Wallets are looked up by address"],
  ["Access to funds", "None. It reads public records and cannot sign"],
  ["Requests", "60 a minute for each caller"],
  ["Response", "JSON, with the period covered and what is missing"],
];

const paid = TOOLS.filter((t) => t.price);
const free = TOOLS.length - paid.length;

const Endpoint = () => (
  <div className="endpoint">
    <code>{MCP_URL}</code>
    <CopyButton text={MCP_URL} label="Copy" className="button button-small" />
  </div>
);

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section className="hero" aria-label="OnFRA">
          <ToolCards cards={CARDS}>
            <h1>Financial intelligence for AI agents</h1>
            <p>One MCP connection gives your agent {TOOLS.length} tools for reading any Celo wallet: what came in, what went out, who was paid, and what looks risky.</p>
            <Endpoint />
            <div className="hero-links">
              <Link href="#connect" className="button">Connect your agent</Link>
              <Link href="/docs" className="button button-quiet">Read the docs</Link>
            </div>
          </ToolCards>
        </section>

        <section className="wrap section two" id="connect">
          <div>
            <h2>Connected in one line</h2>
            <p>Pick your client and paste. Anything that speaks MCP works, and there is no account or key to set up first.</p>
            <p>Then ask about a wallet, such as “How much did 0x… receive last month?” Your agent picks the tool.</p>
            <Link href="/docs/connect" className="more">Connection guide</Link>
          </div>
          <Connect ways={WAYS} />
        </section>

        <section className="wrap section" id="runs">
          <div className="intro">
            <h2>What an agent does with it</h2>
            <p>OnFRA supplies the facts. What to say and what to do next stays with your agent.</p>
          </div>
          <AgentRun runs={RUNS} />
        </section>

        <section className="band" id="tools">
          <div className="wrap section">
            <div className="intro">
              <h2>Call any tool from here</h2>
              <p>Paste a Celo address and run a tool against the live endpoint. This page calls it the way your agent would.</p>
            </div>
            <Explorer tools={TOOLS} groups={CARD_GROUPS} />
          </div>
        </section>

        <section className="wrap section" id="how">
          <div className="intro">
            <h2>Where OnFRA sits</h2>
            <p>Between your agent and the chain. Keys and decisions stay on your side.</p>
          </div>
          <ol className="sides">
            {SIDES.map((s) => (
              <li key={s.name}>
                <h3>{s.name}</h3>
                <ul>
                  {s.has.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                {s.link && <p className="sides-link">{s.link}</p>}
              </li>
            ))}
          </ol>

          <div className="two ledger-part">
            <div>
              <h2>A transfer is not always a payment</h2>
              <p>Hand a model raw records and it adds up fees, swaps, spam and fake tokens as if they were money.</p>
              <p>OnFRA sorts every record first, then adds up in ordinary code. No model touches a figure.</p>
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

        <section className="lilac" id="pricing">
          <div className="wrap section">
            <h2>{free} tools are free</h2>
            <div className="two">
              <div>
                <p>They need no wallet, no key and no sign-up. The other {paid.length} are paid inside the call with x402, in USDC or USDT on Celo.</p>
                <dl className="prices">
                  {paid.map((t) => (
                    <div key={t.name}>
                      <dt>
                        {t.title} <code>{t.name}</code>
                      </dt>
                      <dd>{priceOf(t)}</dd>
                    </div>
                  ))}
                </dl>
                <Link href="/docs/payments" className="more">How payments work</Link>
              </div>
              <div>
                <h3>A paid call, start to finish</h3>
                <ol className="steps">
                  <li>Your agent calls the tool, and OnFRA answers with the price.</li>
                  <li>Your agent signs that exact amount from its own wallet. The network fee is paid for it, so it needs no CELO.</li>
                  <li>OnFRA checks the signature and runs the tool.</li>
                  <li>If it worked, the payment is taken and the answer comes back with a receipt.</li>
                </ol>
                <p className="promise">A call that fails, an empty statement or an unfinished transaction is never charged.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap section two">
          <div>
            <h2>It can look, but it can&apos;t touch</h2>
            <p>OnFRA only reads what is already public on Celo. It has no way to move money, for you or for anyone you look up.</p>
            <p>
              It is registered onchain as <a href={SCAN_URL}>ERC-8004 agent #9219</a>, so other agents can find it and check who runs it.
            </p>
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

        <section className="wrap closing">
          <h2>Point your agent here</h2>
          <Endpoint />
        </section>
      </main>
      <Footer />
    </>
  );
}
