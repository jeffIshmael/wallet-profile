# Payments

16 of the 18 tools are free. Two are paid for each call:

| Tool | Price |
|---|---|
| `explain_transaction` | $0.02 |
| `generate_transaction_statement` | $0.01 |

Payment uses [x402](https://x402.celo.org), an open standard for paying inside a request. Your agent signs a payment from its own wallet. There is no account with us, no invoice and no subscription.

## What your agent needs

A wallet holding **USDC or USDT on Celo mainnet**. It needs no CELO, because Celo's x402 service pays the network fee.

## What happens in a paid call

1. Your agent calls the tool.
2. OnFRA answers with the price and the address to pay.
3. Your agent signs a payment for that amount and calls again with it.
4. OnFRA checks the payment, then runs the tool.
5. If the tool worked, the payment is taken and the answer comes back with a receipt.

## What you are never charged for

- A call that failed.
- A statement for a period without payments.
- A transaction that has not finished yet.

A signed payment works once, and only for the amount your agent signed.

## Pay from code

The x402 client handles steps 2 and 3 for you:

```ts
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { ExactEvmScheme } from "@x402/evm/exact/client";
import { createx402MCPClient } from "@x402/mcp";
import { privateKeyToAccount } from "viem/accounts";

const client = createx402MCPClient({
  name: "my-agent",
  version: "1.0.0",
  schemes: [{ network: "eip155:42220", client: new ExactEvmScheme(privateKeyToAccount(process.env.AGENT_KEY)) }],
  autoPayment: true,
  // Set your own ceiling. This one is 5 cents.
  onPaymentRequested: ({ paymentRequired }) => Number(paymentRequired.accepts[0].amount) <= 50_000,
});
await client.connect(new StreamableHTTPClientTransport(new URL("https://onfra-agent.onrender.com/mcp")));

const statement = await client.callTool("generate_transaction_statement", {
  wallet_address: "0x…",
  period: "last month",
});
```

Give the agent a wallet of its own with a few dollars in it, never your main one.
