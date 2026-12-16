# Start here

OnFRA is financial intelligence for AI agents. Your agent sends a Celo wallet address and gets back exact figures: payments, cash flow, habits, balances and warning signs.

It is an [MCP](https://modelcontextprotocol.io) server with {{COUNT}} tools. Any agent that speaks MCP can use it, and most of it is free.

```
{{MCP_URL}}
```

## Make your first call

Connect the server, then ask your agent something about a wallet. In Claude Code:

```
claude mcp add --transport http onfra {{MCP_URL}}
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
{{EXAMPLE:get_cash_flow_summary}}
```

## Next

- [Tools](/docs/tools): every tool, its inputs and a real response.
- [How figures are counted](/docs/accuracy): what is a payment, and what is not.
- [Payments](/docs/payments): how the {{PAID}} paid tools work.
