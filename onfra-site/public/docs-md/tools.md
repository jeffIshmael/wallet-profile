# Tools

All 18 tools read public records on Celo mainnet. The responses below are for a made-up wallet.

## Payments

### find_payments

Finds payments from a description: by amount, token, sent or received, date, person, or biggest first. With no filters it returns the newest. Leave period out to search as far back as needed.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `amount` | number | The amount they remember, in the token, or in US dollars when no token is named. |
| `token` | string | USDT, USDC, USDm, CELO or another symbol. |
| `direction` | "in" \| "out" \| "any" | in = received, out = sent. Default: `any`. |
| `with_address` | string | Only payments with this other wallet. |
| `period` | string | today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. |
| `order` | "newest" \| "largest" | Default: `newest`. |
| `limit` | integer | 1 when they want one payment. Default: `5`. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "searched": "30d",
  "data_quality": {
    "complete": true,
    "limitations": []
  },
  "match": "exact",
  "total_matches": 3,
  "payments": [
    {
      "direction": "out",
      "usd": 2,
      "amount": 2,
      "token": "USDT",
      "with": "0x5555555555555555555555555555555555555555",
      "with_name": null,
      "is_app": false,
      "at": "2026-12-15T18:37:38.938Z",
      "local_time": "15 December 2026, 18:37",
      "part_of_swap": false,
      "network_fee_usd": 0.002,
      "transaction_hash": "0x0000000000000000000000000000000000000000000000000000000000000050"
    },
    {
      "direction": "out",
      "usd": 20,
      "amount": 20,
      "token": "USDT",
      "with": "0xb20daaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa41f7",
      "with_name": null,
      "is_app": false,
      "at": "2026-12-11T18:37:38.937Z",
      "local_time": "11 December 2026, 18:37",
      "part_of_swap": false,
      "network_fee_usd": 0.002,
      "transaction_hash": "0x000000000000000000000000000000000000000000000000000000000000000a"
    }
  ]
}
```

### explain_transaction

**$0.02 for each call.** Explains one transaction from its hash: what moved, between whom, the fee, and why it failed if it did.

| Input | Type | Notes |
|---|---|---|
| `transaction_hash` | string | Required. The transaction to explain. |
| `wallet_address` | string | Whose side to tell it from. |

Response:

```json
{
  "chain": "celo",
  "transaction_hash": "0x0000000000000000000000000000000000000000000000000000000000000050",
  "block_timestamp": "2026-12-15T18:37:38.938Z",
  "local_time": "15 December 2026, 18:37",
  "perspective_wallet": "0x1111111111111111111111111111111111111111",
  "status": "success",
  "transaction_type": "transfer",
  "details": {
    "sender": "0x1111111111111111111111111111111111111111",
    "recipient": "0x5555555555555555555555555555555555555555",
    "token_transfers": [
      {
        "token": "USDT",
        "token_address": "0x48065fbbe25f71c9282ddf5e1cd6d6a887483d5e",
        "amount": 2,
        "from": "0x1111111111111111111111111111111111111111",
        "to": "0x5555555555555555555555555555555555555555"
      }
    ],
    "network_fee_usd": 0.002
  },
  "data_quality": {
    "complete": true,
    "limitations": []
  }
}
```

### generate_transaction_statement

**$0.01 for each call.** A statement of every payment in a period as a PDF or CSV file, with totals and fees. Returns a private link that works for a day. When the period has no payments there is no file.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `period` | string | today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. Default: `30d`. |
| `format` | "pdf" \| "csv" | Default: `pdf`. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "period": {
    "label": "last month",
    "start": "2026-11-01",
    "end": "2026-11-30",
    "complete": true
  },
  "data_quality": {
    "complete": true,
    "limitations": []
  },
  "currency": "USD",
  "summary": {
    "total_inflow": 0,
    "total_outflow": 70,
    "net_flow": -70,
    "network_fees": 0.006
  },
  "payment_count": 2,
  "statement": {
    "format": "pdf",
    "url": "https://onfra-agent.onrender.com/statements/WyIweDEx…",
    "expires_at": "2026-12-17T18:37:39.125Z",
    "access": "Anyone with this link can open it until it expires."
  }
}
```

### find_recurring_payments

Payments to or from the same person or app that keep a steady pace over the last year, and when the next one is expected.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "period": {
    "label": "1y",
    "start": "2025-12-16",
    "end": "2026-12-16",
    "complete": true
  },
  "data_quality": {
    "complete": true,
    "limitations": []
  },
  "recurring": [
    {
      "address": "0xb20daaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa41f7",
      "name": null,
      "is_app": false,
      "direction": "out",
      "typical_usd": 20,
      "same_amount": true,
      "times": 5,
      "every_days": 30,
      "rhythm": "monthly",
      "last": "2026-12-11",
      "next_expected": "2027-01-11"
    }
  ]
}
```

## Wallet profile

### analyze_wallet

A profile of a wallet over a period: money in and out, how active it is, its age, main token and number of contacts. Use for an overview, questions like tell me about this wallet, how old a wallet is, or habits. For one exact number, use a narrower tool.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `period` | string | today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. Default: `90d`. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "period": {
    "label": "90d",
    "start": "2026-09-17",
    "end": "2026-12-16",
    "complete": true
  },
  "data_quality": {
    "complete": true,
    "limitations": [
      "1 transfer of unknown tokens is not in the totals. Most such tokens are spam."
    ]
  },
  "wallet_overview": {
    "wallet_age_days": 400,
    "total_transactions": 10,
    "active_days": 10,
    "unique_counterparties": 2
  },
  "financial_summary": {
    "total_received_usd": 100,
    "total_sent_usd": 112,
    "net_flow_usd": -12
  },
  "token_overview": {
    "dominant_token": "USDT",
    "dominant_token_share": 76.42,
    "unique_tokens": 4
  },
  "activity": {
    "activity_level": "medium",
    "most_active_period": "weekdays"
  }
}
```

### get_dominant_counterparties

The people and apps a wallet moves the most money with, or meets most often, with first and last dates. Can be limited to money sent or received.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `period` | string | today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. Default: `90d`. |
| `direction` | "any" \| "in" \| "out" | in = who sent money, out = who received it. Default: `any`. |
| `limit` | integer | How many to return. Default: `10`. |
| `sort_by` | "volume" \| "frequency" | Default: `volume`. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "period": {
    "label": "90d",
    "start": "2026-09-17",
    "end": "2026-12-16",
    "complete": true
  },
  "data_quality": {
    "complete": true,
    "limitations": [
      "1 transfer of unknown tokens is not in the totals. Most such tokens are spam."
    ]
  },
  "sort_by": "volume",
  "total_counterparties": 2,
  "counterparties": [
    {
      "address": "0x5555555555555555555555555555555555555555",
      "label": null,
      "entity_type": "wallet",
      "interaction_count": 3,
      "total_volume_usd": 152,
      "sent_usd": 52,
      "received_usd": 100,
      "direction": "both",
      "first_seen": "2026-11-12",
      "last_seen": "2026-12-15"
    },
    {
      "address": "0xb20daaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa41f7",
      "label": null,
      "entity_type": "wallet",
      "interaction_count": 3,
      "total_volume_usd": 60,
      "sent_usd": 60,
      "received_usd": 0,
      "direction": "outgoing",
      "first_seen": "2026-10-12",
      "last_seen": "2026-12-11"
    }
  ]
}
```

### get_wallet_activity

Number of transactions, active days, first and last dates, and whether activity is rising or falling, whatever the amounts.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `period` | string | today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. Default: `90d`. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "period": {
    "label": "90d",
    "start": "2026-09-17",
    "end": "2026-12-16",
    "complete": true
  },
  "data_quality": {
    "complete": true,
    "limitations": []
  },
  "activity": {
    "transaction_count": 10,
    "active_days": 10,
    "average_transactions_per_active_day": 1,
    "first_activity": "2026-10-12",
    "last_activity": "2026-12-15"
  },
  "activity_pattern": {
    "frequency": "regular",
    "trend": "increasing"
  }
}
```

### get_money_personality

A playful personality for a wallet, such as The Night Owl, with the number behind it. Use for personality questions and roasts.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `period` | string | today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. Default: `90d`. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "period": {
    "label": "90d",
    "start": "2026-09-17",
    "end": "2026-12-16",
    "complete": true
  },
  "data_quality": {
    "complete": true,
    "limitations": []
  },
  "personality": {
    "name": "The Steady Hand",
    "why": "6 payments, and no single habit runs the show."
  },
  "more_to_play_with": {
    "payments": 6,
    "sent_usd": 112,
    "received_usd": 100,
    "sent_under_a_dollar": 0,
    "swaps": 1,
    "biggest_sent": {
      "usd": 50,
      "on": "2026-11-12",
      "to": "0x5555555555555555555555555555555555555555"
    }
  }
}
```

## Cash flow

### get_cash_flow_summary

Total received, total sent and the difference, in US dollars, for a period.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `period` | string | today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. Default: `30d`. |

Response:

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

### get_monthly_history

Money in and out for each recent month, and what is typical for a month. Use for monthly income, a normal month, or how months compare over time.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `months` | integer | How many months, up to 12. Default: `6`. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "data_quality": {
    "complete": true,
    "limitations": [
      "1 transfer of unknown tokens is not in the totals. Most such tokens are spam."
    ]
  },
  "months": [
    {
      "month": "2026-07",
      "in_usd": 0,
      "out_usd": 0,
      "finished": true
    },
    {
      "month": "2026-08",
      "in_usd": 0,
      "out_usd": 20,
      "finished": true
    },
    {
      "month": "2026-09",
      "in_usd": 0,
      "out_usd": 20,
      "finished": true
    },
    {
      "month": "2026-10",
      "in_usd": 0,
      "out_usd": 20,
      "finished": true
    },
    {
      "month": "2026-11",
      "in_usd": 0,
      "out_usd": 70,
      "finished": true
    },
    {
      "month": "2026-12",
      "in_usd": 100,
      "out_usd": 22,
      "finished": false
    }
  ],
  "typical_month_in_usd": 0,
  "typical_month_out_usd": 20,
  "typical_is_based_on": "4 finished months with activity"
}
```

### compare_periods

Money in, money out and number of transactions in two periods, side by side. To compare this month with last month fairly, use the same days of each, such as 2026-12-01/2026-12-16 and 2026-11-01/2026-11-16.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `current_period` | string | Required. today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. |
| `previous_period` | string | Required. today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "period": {
    "label": "this month",
    "start": "2026-12-01",
    "end": "2026-12-16",
    "complete": false
  },
  "data_quality": {
    "complete": true,
    "limitations": [
      "1 transfer of unknown tokens is not in the totals. Most such tokens are spam.",
      "The two periods are not the same length (16 and 30 days), so compare them with care."
    ]
  },
  "comparison": {
    "current_period": {
      "label": "this month",
      "start": "2026-12-01",
      "end": "2026-12-16",
      "complete": false
    },
    "previous_period": {
      "label": "last month",
      "start": "2026-11-01",
      "end": "2026-11-30",
      "complete": true
    },
    "windows_equivalent": false
  },
  "metrics": {
    "inflow": {
      "current": 100,
      "previous": 0,
      "change_percent": null
    },
    "outflow": {
      "current": 22,
      "previous": 70,
      "change_percent": -68.57
    },
    "net_flow": {
      "current": 78,
      "previous": -70,
      "change_percent": 211.43
    },
    "transaction_count": {
      "current": 6,
      "previous": 3,
      "change_percent": 100
    }
  }
}
```

### get_spending_breakdown

Money sent in a period, split by who received it, by token, or by people and apps.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `period` | string | today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. Default: `30d`. |
| `group_by` | "counterparty" \| "token" \| "category" | Default: `counterparty`. |

Response:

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
  "group_by": "counterparty",
  "total_spending_usd": 22,
  "groups": 2,
  "breakdown": [
    {
      "label": "0xb20daaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa41f7",
      "name": null,
      "is_app": false,
      "amount_usd": 20,
      "share_percent": 90.91,
      "transaction_count": 1
    },
    {
      "label": "0x5555555555555555555555555555555555555555",
      "name": null,
      "is_app": false,
      "amount_usd": 2,
      "share_percent": 9.09,
      "transaction_count": 1
    }
  ]
}
```

### get_network_fees

Network fees a wallet paid in a period: total, average, highest, share of money sent, and how many of its transactions failed.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `period` | string | today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. Default: `30d`. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "period": "30d",
  "data_quality": {
    "complete": true,
    "limitations": []
  },
  "total_usd": 0.01,
  "transactions": 5,
  "average_usd": 0.002,
  "highest_usd": 0.002,
  "failed_transactions": 1,
  "percent_of_money_sent": 0.05
}
```

## Tokens

### get_token_balances

Tokens a wallet holds now, with their value. Tokens without a trusted price are counted, and listed only with include_unknown.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `include_unknown` | boolean | Also list unpriced and suspicious tokens. Default: `false`. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "data_quality": {
    "complete": true,
    "limitations": [
      "1 other tokens have no trusted price and are not in the total."
    ]
  },
  "total_value_usd": 65.2,
  "tokens": [
    {
      "symbol": "USDT",
      "contract_address": "0x48065fbbe25f71c9282ddf5e1cd6d6a887483d5e",
      "balance": 64.2,
      "value_usd": 64.2
    },
    {
      "symbol": "CELO",
      "contract_address": "0x471ece3750da237f93b8e339c536989b8978a438",
      "balance": 10,
      "value_usd": 1
    }
  ],
  "other_tokens": {
    "count": 1,
    "suspicious": 1
  }
}
```

### get_token_breakdown

How much money moved in each token during a period. For what a wallet holds now, use get_token_balances.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `period` | string | today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. Default: `90d`. |
| `metric` | "volume" \| "received" \| "sent" | Default: `volume`. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "period": {
    "label": "90d",
    "start": "2026-09-17",
    "end": "2026-12-16",
    "complete": true
  },
  "data_quality": {
    "complete": true,
    "limitations": [
      "1 transfer of unknown tokens is not in the totals. Most such tokens are spam."
    ]
  },
  "metric": "volume",
  "tokens": [
    {
      "symbol": "USDT",
      "received_usd": 100,
      "sent_usd": 62,
      "total_volume_usd": 162,
      "share_percent": 76.42,
      "payments": 5
    },
    {
      "symbol": "USDC",
      "received_usd": 0,
      "sent_usd": 50,
      "total_volume_usd": 50,
      "share_percent": 23.58,
      "payments": 1
    }
  ],
  "dominant_token": {
    "symbol": "USDT",
    "share_percent": 76.42
  }
}
```

### get_swap_history

Which tokens a wallet swapped into which, how many times and for how much.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |
| `period` | string | today, yesterday, 2026-12-16, 7d, 30d, 90d, 1y, all, 2026, 2026-11 or 2026-11-01/2026-11-30. Default: `1y`. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "period": {
    "label": "1y",
    "start": "2025-12-16",
    "end": "2026-12-16",
    "complete": true
  },
  "data_quality": {
    "complete": true,
    "limitations": []
  },
  "total_swaps": 1,
  "pairs": [
    {
      "from": "CELO",
      "to": "USDT",
      "times": 1,
      "usd": 4
    }
  ]
}
```

## Safety

### check_address

What is publicly known about an address before dealing with it: person or app, how old and active it is, scam flags, look-alikes of known contacts, and history with the person's wallet. It finds warning signs. It cannot prove an address is safe.

| Input | Type | Notes |
|---|---|---|
| `address` | string | Required. The address to check. |
| `wallet_address` | string | The person's own wallet, to see any history between the two. |

Response:

```json
{
  "address": "0xb20daaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa41f7",
  "chain": "celo",
  "is_own_wallet": false,
  "kind": "person",
  "name": null,
  "tags": [],
  "age_days": 400,
  "transaction_count": 900,
  "result": "no_warning_signs_found",
  "signs": [
    {
      "level": "good",
      "text": "It has been in use for 400 days, with 900 transactions."
    },
    {
      "level": "info",
      "text": "This wallet has 5 payments with it in the last year."
    }
  ],
  "history_with_wallet": {
    "payments": 5,
    "sent_usd": 100,
    "received_usd": 0,
    "last": "2026-12-11"
  },
  "data_quality": {
    "complete": true,
    "limitations": [
      "These are public signs only. No check can prove an address is safe."
    ]
  }
}
```

### get_token_approvals

Apps that still have permission to spend a wallet's tokens, and whether that permission is unlimited.

| Input | Type | Notes |
|---|---|---|
| `wallet_address` | string | Required. The wallet's full 0x address. |

Response:

```json
{
  "wallet_address": "0x1111111111111111111111111111111111111111",
  "chain": "celo",
  "open_permissions": 1,
  "unlimited": 1,
  "permissions_ever_given": 2,
  "permissions": [
    {
      "token": "USDT",
      "token_contract": "0x48065fbbe25f71c9282ddf5e1cd6d6a887483d5e",
      "spender": "0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      "given_at": "2026-12-07T18:37:38.000Z",
      "unlimited": true,
      "allowance": null,
      "spender_name": "Router",
      "spender_code_published": true,
      "spender_flagged": false
    }
  ],
  "data_quality": {
    "complete": true,
    "limitations": [
      "Finds permissions the wallet gave directly. One given by a signature or inside another transaction may not be listed."
    ]
  }
}
```
