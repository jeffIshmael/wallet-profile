# OnFRA (Onchain Financial Reputation Agent) — Comprehensive Overview

> **Elevator Pitch:** OnFRA is an autonomous onchain financial reputation and credit-scoring intelligence agent on the Celo network. It turns a user's raw onchain transaction history into lender-ready financial statements, risk scores, and tamper-proof onchain attestations—giving crypto earners a provable financial track record without exposing them to traditional banking gatekeepers.

---

## 1. The Core Problem

### "Your wallet knows your income. Your lender doesn't."
Millions of global freelancers, remote contractors, DAO contributors, and Web3 developers earn their livelihood in cryptocurrency and stablecoins. However, when seeking:
* Personal or business loans
* Undercollateralized DeFi credit
* Housing leases or merchant financing
* Credit lines and cards

They encounter traditional gatekeepers that demand **fiat bank statements, corporate payslips, and local tax returns**. 
* **The Disconnect:** These users have years of reliable, recurring cash flow trapped on public blockchains, but traditional risk engines cannot parse or trust raw wallet data.
* **The DeFi Disconnect:** Most DeFi lending platforms still require 150%+ overcollateralization because they cannot assess borrower creditworthiness or cash flow consistency.

---

## 2. What OnFRA Does

OnFRA bridges this gap by acting as an **independent onchain financial assessor and underwriter**:

1. **Autonomous Financial Ingestion:** Reads multi-asset transaction histories on Celo (CELO, cUSD, cEUR, USDT, USDC).
2. **AI-Powered Financial Underwriting:** Analyzes recurring inflows, savings behavior, wallet maturity, and financial stability.
3. **Four Core Financial Metrics:**
   - **Financial Health Score:** Overall financial discipline, balance retention, and debt-to-inflow ratios.
   - **Reputation Score:** Longevity, transaction diversity, smart contract interaction safety, and protocol engagement.
   - **Income Stability Index:** Frequency, consistency, and standard deviation of monthly inflows (distinguishing salary from trading noise).
   - **Loan Capacity & Risk Recommendation:** Safe borrowing limits, recommended repayment windows, and risk tiers (Low, Medium, High).
4. **Onchain Verifiable Attestation (Financial Passport):** Publishes cryptographic proofs of reports to the `OnchainReporter` smart contract on Celo, registered under OnFRA’s ERC-8004 identity. Lenders can verify the report onchain via smart contract or REST API.

---

## 3. Platform Architecture & Components

```
┌────────────────────────────────────────────────────────┐
│                   User / Lender UI                     │
│        (Next.js Web Dashboard & Verification Portal)   │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│                      Web API Layer                     │
│   • /api/agent/analyze  (Run full wallet analysis)     │
│   • /api/agent/chat     (Conversational financial Q&A) │
│   • /api/agent/report   (Generate signed report)       │
│   • /api/agent/verify   (Verify onchain report hash)   │
│   • HTTP 402 (x402) Paywall Facilitator                │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│                      OnFRA Agent                       │
│             (LangChain Analytical Engine)              │
│   • Ingestion of Celo blockchain activity              │
│   • Inflow/outflow classification & outlier filtering  │
│   • Credit risk modeling & scoring algorithms          │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│                   Celo Mainnet Layer                   │
│   • OnchainReporter UUPS Proxy (Attestation Registry)   │
│   • ERC-8004 Identity Registry (#9219)                │
│   • x402 Machine Settlement Facilitator                │
└────────────────────────────────────────────────────────┘
```

### Live Contract Addresses (Celo Mainnet)
* **ERC-8004 Agent ID:** `#9219` ([8004scan.io/agents/celo/9219](https://8004scan.io/agents/celo/9219))
* **OnchainReporter Proxy:** `0xE7621aF5dE3806ba26115bdC89190c65ed835C21`
* **ERC-8004 Identity Registry:** `0x8004A169FB4a3325136EB29fA0ceB6D2e539a432`

---

## 4. How the Flow Works (End-to-End)

1. **Connect & Authorize:** The user connects their Celo wallet (Privy / MiniPay / Injected).
2. **Analysis:** OnFRA scans onchain activity, identifies inflow patterns (recurring employer/client addresses, frequency), and filters out wash trades or high-volatility speculative spikes.
3. **Dashboard Insights:** The user views their real-time financial report with health ratings, income trajectory, and borrowing capacity.
4. **Attestation & Paywall (x402):**
   - The user or external lender requests a verified Financial Passport (`REP-XXXX`).
   - Payment is settled seamlessly via the **x402 payment protocol** (machine-to-machine micropayments without signups).
   - OnFRA hashes the report data and submits an attestation transaction to the `OnchainReporter` smart contract on Celo mainnet.
5. **Verification:**
   - Any third party (fintech app, micro-lender, landlord) can visit `https://app.onfra.xyz/verify` or call `/api/agent/verify/{reportId}` to verify the integrity and validity of the attestation onchain.

---

## 5. Potential Brainstorming Angles for ChatGPT

Here are areas where OnFRA can evolve, especially for hackathons, partnerships, and market expansion:

1. **Decentralized Undercollateralized Lending Integration:**
   - How can DeFi lending pools (e.g., Aave, compound forks, or Celo-native lending markets like Moola/Ubeswap/Textile) dynamically adjust collateral requirements based on OnFRA's reputation score?
2. **Expansion to Emerging Market Stablecoins (wFIAT):**
   - Scoring gig workers earning in Ripio local stablecoins (**wARS** in Argentina, **wBRL** in Brazil, **wCOP** in Colombia) where local inflation is high and freelance dollar/stablecoin earnings are rampant.
3. **Regulated Dollar Corridor (USA₮ & Self ID):**
   - Integrating zero-knowledge human proof (**Self protocol**) to prevent Sybil farming of reputation, and settling report fees in Anchorage-backed **USA₮** for US compliance.
4. **Agent-to-Agent Micro-Underwriting (Autonomous Economy):**
   - AI agents hiring other AI agents or renting compute via x402: OnFRA can act as the credit oracle assessing whether an agent has sufficient balance and reliable past performance to be granted credit terms.
5. **Privacy-Preserving Proofs (zk-SNARKs):**
   - Allowing a borrower to prove: *"My monthly income exceeds $3,000 and my Health Score is > 750"* without revealing specific counterparty wallet addresses or historical account balances.

