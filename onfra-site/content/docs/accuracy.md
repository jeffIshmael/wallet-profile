# How figures are counted

Language models are poor at arithmetic over hundreds of rows. In OnFRA, no model touches a figure: ordinary code reads the records and adds them up. The same question always gives the same number.

The hard part is deciding what counts. These are the rules.

## What counts as a payment

| On the chain | In the figures |
|---|---|
| A transfer to or from someone else | Counted |
| Part of a token swap | Left out of money in and out, and listed by `get_swap_history` |
| A transfer from a wallet to itself | Left out |
| A network fee, also when it is paid in a stablecoin | Counted only by `get_network_fees` |
| A payment under one cent | Left out of totals and contacts, as most are spam or automatic |
| A token without a trusted price | Left out of totals, and mentioned in `limitations` |

## Prices

- **USDT, USDC, USDm and USAT** count as one US dollar.
- **CELO** uses today's price, also for older payments.
- **Other tokens** have no value in the totals. Anyone can make a token and give it any name, so tokens are recognised by contract address and never by name.

## Periods

Each answer states its `start` and `end`. Days and months are in UTC. Months that have not finished are marked, and "a typical month" uses finished months only.

## When something is missing

`data_quality.complete` is `false` when the records could not be read in full, and `limitations` says what is missing. A failure is always reported as a failure, never as a zero.

## What OnFRA can't tell you

- **Why a payment was made.** The chain shows who, when and how much.
- **Who is behind an address,** unless the app published its name.
- **That an address is safe.** `check_address` finds public warning signs. No check can prove the opposite.
