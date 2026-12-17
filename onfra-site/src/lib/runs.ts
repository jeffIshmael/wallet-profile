import { day, monthName, usd, who, type Json } from "./cards";
import { TOOLS } from "./site";

/** One job an agent does with OnFRA, told from the request to its reply. */
export interface Run {
  who: string;
  job: string;
  ask: string;
  calls: { tool: string; args: string; price: number; got: string[] }[];
  reply: string;
}

// Every figure is read from the same sample responses as the tool list, so the two cannot disagree.
const from = (name: string): Json => TOOLS.find((t) => t.name === name)!.example;
const priceOfTool = (name: string) => TOOLS.find((t) => t.name === name)!.price;

const repeat = from("find_recurring_payments").recurring[0];
const address = from("check_address");
const months = from("get_monthly_history");
const closed = months.months.filter((m: Json) => m.finished).at(-1);
const statement = from("generate_transaction_statement");
const compared = from("compare_periods");
const spent = from("get_spending_breakdown");
const WALLET = `wallet_address: "${who(compared.wallet_address)}"`;
const payee = who(repeat.address);
const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const call = (tool: string, args: string, got: string[]) => ({ tool, args, price: priceOfTool(tool), got });

export const RUNS: Run[] = [
  {
    who: "A payment agent",
    job: "Checks an address before it pays",
    ask: `Send ${payee} the usual.`,
    calls: [
      call("find_recurring_payments", WALLET, [`${usd(repeat.typical_usd)} ${repeat.rhythm} to ${payee}`, `next expected ${day(repeat.next_expected)}`]),
      call("check_address", `address: "${payee}"`, ["no warning signs found", `in use for ${address.age_days} days`, `paid ${address.history_with_wallet.payments} times before`]),
    ],
    reply: `The usual is ${usd(repeat.typical_usd)}, once a month, and it isn't due until ${day(repeat.next_expected)}. I found no warning signs, and you've paid this address ${address.history_with_wallet.payments} times. Shall I send it now?`,
  },
  {
    who: "A bookkeeping agent",
    job: "Closes the month and files a statement",
    ask: `Close ${monthName(closed.month)} for this wallet.`,
    calls: [
      call("get_monthly_history", WALLET, [`${usd(closed.out_usd)} out in ${monthName(closed.month)}`, `typical month ${usd(months.typical_month_out_usd)}`]),
      call("generate_transaction_statement", `${WALLET}, period: "last month"`, [count(statement.payment_count, "payment"), `${usd(statement.summary.network_fees)} in network fees`, "PDF ready to download"]),
    ],
    reply: `${monthName(closed.month)} is closed: ${usd(closed.out_usd)} sent in ${count(statement.payment_count, "payment")}, against ${usd(months.typical_month_out_usd)} in a typical month. The statement is attached.`,
  },
  {
    who: "A treasury agent",
    job: "Reports when spending changes",
    ask: "Are we spending more than last month?",
    calls: [
      call("compare_periods", `${WALLET}, current_period: "this month", previous_period: "last month"`, [`${usd(compared.metrics.outflow.current)} so far this month`, `${usd(compared.metrics.outflow.previous)} last month`, "the periods are not the same length"]),
      call("get_spending_breakdown", WALLET, [`${usd(spent.breakdown[0].amount_usd)} to ${who(spent.breakdown[0].label)}`, `${usd(spent.breakdown[1].amount_usd)} to ${who(spent.breakdown[1].label)}`]),
    ],
    reply: `No. You've sent ${usd(compared.metrics.outflow.current)} so far, against ${usd(compared.metrics.outflow.previous)} in all of last month. This month isn't over, so treat that as an early reading. Most of it went to ${who(spent.breakdown[0].label)}.`,
  },
];
