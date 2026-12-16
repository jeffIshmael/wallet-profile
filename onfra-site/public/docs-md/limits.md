# Limits and errors

| | |
|---|---|
| Network | Celo mainnet |
| Transport | MCP over Streamable HTTP |
| Key or account | None |
| Requests | 60 a minute for each caller |
| Statement links | Work for 24 hours, then expire |
| Time zone | UTC |

## Speed

A wallet's first question takes the longest, because its history is read from the chain. A busy wallet can take 10 to 20 seconds. Questions that follow within a few minutes are much faster. Give calls a timeout of at least 45 seconds.

## Errors

A failed call returns `isError: true` and a sentence that explains it. Show it to your model, which can usually put it right.

| What you see | What to do |
|---|---|
| `Wrong input: …` | Fix the named field and call again |
| `The public records did not answer just now.` | Wait a moment and call again |
| `Too many requests.` (HTTP 429) | Wait for the number of seconds in `retry-after` |
| A price instead of an answer | The tool is paid. See [Payments](/docs/payments) |
| `Payments are not working right now` | Use the free tools, and try the paid one later. You were not charged |
