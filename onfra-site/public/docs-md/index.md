# Start here

OnFRA is financial intelligence for AI agents. Your agent sends a Celo wallet address and gets back exact figures: payments, cash flow, habits, balances and warning signs.

It is an [MCP](https://modelcontextprotocol.io) server with 18 tools. Any agent that speaks MCP can use it, and most of it is free.

```
https://onfra-agent.onrender.com/mcp
```

## Make your first call

Connect the server, then ask your agent something about a wallet. In Claude Code:

```
claude mcp add --transport http onfra https://onfra-agent.onrender.com/mcp
```

Then ask:

```
How much did 0x… receive last month?   (use any Celo wallet)
```

Your agent picks `get_cash_flow_summary`, and OnFRA returns the total. See [Connect your agent](/docs/connect) for Cursor, VS Code and your own code.

## What you don't need

- **An account or an API key.** Free tools work at once. Paid tools are paid for in the call itself.
- **A wallet connection.** OnFRA only reads public records. It can't move money, and it never asks for a private key.
- **Your own indexer.** Reading the chain, pricing tokens and filtering spam all happen on our side.

## What you get back

Every answer is JSON, with the period it covers and a `data_quality` note. When part of a wallet's history could not be read, `complete` is `false` and `limitations` says why. Pass that on to your user rather than presenting a partial figure as final.

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "period": {
    "label": "30d",
    "start": "2026-11-16",
    "end": "2026-12-16",
    "complete": true
  },
  "data_quality": {
    "complete": true,
    "limitations": [
      "1 transfer of unknown tokens is not in the totals. Most such tokens are spam."
    ]
  },
  "currency": "USD",
  "cash_flow": {
    "total_inflow": 100,
    "total_outflow": 22,
    "net_flow": 78
  },
  "transaction_counts": {
    "incoming": 1,
    "outgoing": 2
  },
  "averages": {
    "daily_inflow": 3.33,
    "daily_outflow": 0.73
  }
}
```

## Next

- [Tools](/docs/tools): every tool, its inputs and a real response.
- [How figures are counted](/docs/accuracy): what is a payment, and what is not.
- [Payments](/docs/payments): how the two paid tools work.
