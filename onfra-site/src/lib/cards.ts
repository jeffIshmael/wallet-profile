import { TOOLS, priceOf } from "./site";

/** One tool as a card: what someone asks, what the agent sends, and what comes back, in plain words. */
export interface Card {
  name: string;
  title: string;
  group: string;
  price: string;
  paid: boolean;
  ask: string;
  sends: [string, string][];
  returns: [string, string][];
}

export const CARD_GROUPS = ["Cash flow", "Payments", "Safety", "Wallet profile", "Tokens"];

// The examples come from tools.json as they are, so a card shows figures the tool really returned.
/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
type Json = any;
const usd = (n: number) => `${n < 0 ? "−" : ""}$${Math.abs(n).toLocaleString("en-US", { maximumFractionDigits: 3, minimumFractionDigits: Math.abs(n) % 1 ? 2 : 0 })}`;
const who = (a: string) => `${a.slice(0, 6)}…${a.slice(-4)}`;
const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const month = (ym: string) => new Date(`${ym}-01`).toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
const first = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/_/g, " ");

const RETURNS: Record<string, (e: Json) => [string, string][]> = {
  get_cash_flow_summary: (e) => [["Money in", usd(e.cash_flow.total_inflow)], ["Money out", usd(e.cash_flow.total_outflow)], ["Difference", `+${usd(e.cash_flow.net_flow)}`]],
  get_monthly_history: (e) => [...e.months.slice(-3, -1).map((m: Json) => [`Sent in ${month(m.month)}`, usd(m.out_usd)]), ["Typical month", usd(e.typical_month_out_usd)]] as [string, string][],
  compare_periods: (e) => [["Sent this month", usd(e.metrics.outflow.current)], ["Sent last month", usd(e.metrics.outflow.previous)], ["Change", `−${Math.abs(Math.round(e.metrics.outflow.change_percent))}%`]],
  get_spending_breakdown: (e) => [...e.breakdown.slice(0, 2).map((b: Json) => [`To ${who(b.label)}`, `${usd(b.amount_usd)}, ${Math.round(b.share_percent)}%`]), ["Total", usd(e.total_spending_usd)]] as [string, string][],
  get_network_fees: (e) => [["Fees paid", usd(e.total_usd)], ["Transactions", String(e.transactions)], ["Failed", String(e.failed_transactions)]],
  find_payments: (e) => [...e.payments.map((p: Json) => [`${day(p.at)}, to ${who(p.with)}`, `${p.amount} ${p.token}`]), ["Found", `${e.total_matches} payments`]] as [string, string][],
  explain_transaction: (e) => [["Sent", `${e.details.token_transfers[0].amount} ${e.details.token_transfers[0].token}`], ["To", who(e.details.recipient)], ["Fee", usd(e.details.network_fee_usd)]],
  generate_transaction_statement: (e) => [["Payments", String(e.payment_count)], ["Money out", usd(e.summary.total_outflow)], ["File", `${e.statement.format.toUpperCase()}, ready to download`]],
  find_recurring_payments: (e) => [["To", who(e.recurring[0].address)], ["Amount", `${usd(e.recurring[0].typical_usd)}, ${e.recurring[0].rhythm}`], ["Next expected", day(e.recurring[0].next_expected)]],
  check_address: (e) => [["Result", first(e.result.replace("_found", ""))], ["In use for", `${e.age_days} days`], ["You paid it", `${e.history_with_wallet.payments} times`]],
  get_token_approvals: (e) => [["App", e.permissions[0].spender_name], ["Can spend", `${e.permissions[0].unlimited ? "Unlimited" : e.permissions[0].allowance} ${e.permissions[0].token}`], ["Allowed on", day(e.permissions[0].given_at)]],
  analyze_wallet: (e) => [["Age", `${e.wallet_overview.wallet_age_days} days`], ["Transactions", String(e.wallet_overview.total_transactions)], ["Main token", `${e.token_overview.dominant_token}, ${Math.round(e.token_overview.dominant_token_share)}%`]],
  get_dominant_counterparties: (e) => e.counterparties.slice(0, 2).map((c: Json) => [who(c.address), usd(c.total_volume_usd)]).concat([["People and apps", String(e.total_counterparties)]]),
  get_wallet_activity: (e) => [["Active days", String(e.activity.active_days)], ["Last active", day(e.activity.last_activity)], ["Trend", first(e.activity_pattern.trend)]],
  get_money_personality: (e) => [["Type", e.personality.name], ["Payments", String(e.more_to_play_with.payments)], ["Biggest sent", usd(e.more_to_play_with.biggest_sent.usd)]],
  get_token_balances: (e) => [...e.tokens.map((t: Json) => [t.symbol, `${t.balance}, ${usd(t.value_usd)}`]), ["Fake tokens", `${e.other_tokens.suspicious} found`]] as [string, string][],
  get_token_breakdown: (e) => [...e.tokens.map((t: Json) => [t.symbol, `${usd(t.total_volume_usd)}, ${Math.round(t.share_percent)}%`]), ["Most used", e.dominant_token.symbol]] as [string, string][],
  get_swap_history: (e) => [["From", e.pairs[0].from], ["To", e.pairs[0].to], ["Worth", usd(e.pairs[0].usd)]],
};

const SENT: Record<string, string> = { wallet_address: "Wallet", address: "Address", transaction_hash: "Transaction", period: "Period", direction: "Direction", limit: "How many" };
const value = (k: string, v: unknown) => (typeof v === "string" && v.startsWith("0x") ? who(v) : k === "direction" ? (v === "out" ? "Sent" : "Received") : first(String(v)));

export const CARDS: Card[] = CARD_GROUPS.flatMap((g) => TOOLS.filter((t) => t.group === g)).map((t) => ({
  name: t.name,
  title: t.title,
  group: t.group,
  price: t.price ? `${priceOf(t)} a call` : "Free",
  paid: t.price > 0,
  ask: t.ask.replace(/'/g, "’"),
  sends:
    t.name === "compare_periods"
      ? [["Wallet", who(String(t.exampleInput.wallet_address))], ["Periods", "This month, last month"]]
      : Object.entries(t.exampleInput).slice(0, 2).map(([k, v]) => [SENT[k] ?? first(k), value(k, v)]),
  returns: RETURNS[t.name]?.(t.example) ?? [],
}));
