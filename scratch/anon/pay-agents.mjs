/**
 * Pay Anon GET /v1/index/agents with USDT via x402 v2 (Celo).
 * Uses AGENT_PRIVATE_KEY from onfra-x402-client/.env
 */
import { writeFileSync } from "node:fs";
import { config } from "dotenv";
import { privateKeyToAccount } from "viem/accounts";
import { x402Client, x402HTTPClient } from "@x402/core/client";
import { ExactEvmScheme, toClientEvmSigner } from "@x402/evm";

config({ path: "/Users/jeff/onfra-x402-client/.env" });

const key = process.env.AGENT_PRIVATE_KEY?.trim();
if (!key?.startsWith("0x")) {
  console.error("missing AGENT_PRIVATE_KEY");
  process.exit(1);
}

const account = privateKeyToAccount(key);
const USDT = "0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e";
const CELO = "eip155:42220";
const url = "https://anon.sterntalerapp.xyz/v1/index/agents?x402=1&live=1&limit=5";
const maxAtomic = 20_000n; // $0.02

const signer = toClientEvmSigner(account);
const client = new x402Client().register(CELO, new ExactEvmScheme(signer));
client.registerPolicy((_v, reqs) =>
  reqs.filter((r) => {
    const amount = BigInt(r.amount ?? r.maxAmountRequired ?? "0");
    return (
      r.scheme === "exact" &&
      (r.network === CELO || r.network === "celo") &&
      r.asset?.toLowerCase() === USDT.toLowerCase() &&
      amount > 0n &&
      amount <= maxAtomic
    );
  })
);
const http = new x402HTTPClient(client);

console.log("payer", account.address);
console.log("url", url);

const quote = await fetch(url, { headers: { Accept: "application/json" } });
const quoteBodyText = await quote.text();
console.log("quote", quote.status);
if (quote.status !== 402) {
  console.error("expected 402", quoteBodyText.slice(0, 500));
  process.exit(1);
}

let quoteBody;
try {
  quoteBody = JSON.parse(quoteBodyText);
} catch {
  quoteBody = undefined;
}

const paymentRequired = http.getPaymentRequiredResponse(
  (n) => quote.headers.get(n),
  quoteBody
);
console.log(
  "accepts",
  paymentRequired.accepts?.map((a) => ({
    asset: a.asset,
    amount: a.amount ?? a.maxAmountRequired,
    network: a.network,
    name: a.extra?.name,
  }))
);

const payload = await http.createPaymentPayload(paymentRequired);
const payHeaders = http.encodePaymentSignatureHeader(payload);
console.log("payment headers", Object.keys(payHeaders));

const paid = await fetch(url, {
  headers: { Accept: "application/json", ...payHeaders },
});
const paidText = await paid.text();
let settle;
try {
  settle = http.getPaymentSettleResponse((n) => paid.headers.get(n));
} catch {
  settle = undefined;
}

const out = {
  at: new Date().toISOString(),
  payer: account.address,
  url,
  quoteStatus: quote.status,
  paidStatus: paid.status,
  settle,
  paymentHeaderNames: Object.keys(payHeaders),
  bodyPreview: paidText.slice(0, 8000),
  bodyLen: paidText.length,
};
writeFileSync(
  "/Users/jeff/Onchain Fin Agent/scratch/anon/paid_agents.json",
  JSON.stringify(out, null, 2)
);
console.log("paid status", paid.status);
console.log("settle", settle);
console.log("body preview", paidText.slice(0, 1500));
