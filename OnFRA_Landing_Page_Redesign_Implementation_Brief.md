# OnFRA Landing Page Redesign --- Implementation Brief for Coding Agent

**Project:** OnFRA\
**Target:** `onfra-site` landing page\
**Primary file identified in the current audit:**
`onfra-site/src/app/page.tsx`\
**Purpose:** Reposition and redesign the public landing page so it
speaks first to people who earn or transact in crypto, while retaining
OnFRA's existing product capabilities and keeping developer/agent
infrastructure discoverable in a secondary area.

------------------------------------------------------------------------

## 1. Product positioning

### Primary positioning

**OnFRA helps people make sense of the money moving through their crypto
wallets.**

It turns public wallet activity into understandable transaction records,
income and spending insights, financial reports, and a shareable
financial profile.

The homepage must sell the user outcome, not the underlying
infrastructure.

### Primary audience

-   Freelancers and independent workers paid in crypto.
-   DAO contributors and people receiving onchain payments.
-   Gig workers and crypto earners who need a clearer record of their
    income.
-   People who want to understand their wallet activity or prepare a
    financial record.

### Secondary audiences

-   Organizations and treasury operators who need wallet statements and
    financial reporting.
-   AI-agent operators and developers who want programmatic access to
    wallet financial intelligence.

These secondary audiences remain important, but must not compete with
the primary user message in the hero.

### Positioning hierarchy

1.  **Understand your wallet activity.**
2.  **Create clear transaction statements and financial reports.**
3.  **Make your crypto income easier to explain and share.**
4.  **Explore financial health and reputation insights.**
5.  **For developers:** access OnFRA through APIs, agent skills and
    x402.

Do not position OnFRA as a lender, loan marketplace, bank, or guarantee
of credit approval.

### Important claim boundaries

Use careful, evidence-based language:

-   Say **"estimate income from wallet activity"**, not "verify your
    salary" unless the underlying methodology and source data genuinely
    verify salary.
-   Say **"shareable financial report"** or **"onchain-verified
    report"** only where the relevant report verification flow supports
    that exact claim.
-   Do not promise that a bank or lender will accept an OnFRA report.
-   Do not imply that a financial health score guarantees
    creditworthiness or loan approval.
-   Make clear that analysis is based on publicly available onchain
    activity and may not represent a person's complete financial
    situation.
-   Do not invent user counts, testimonials, partner endorsements,
    ratings, or performance statistics.

------------------------------------------------------------------------

## 2. Core creative direction

Use a **trust-forward fintech visual language with OnFRA's existing dark
identity and lavender accent**.

The result should feel like a credible financial product, not a
developer tool and not a conventional bank.

### Visual principles to borrow

-   From WhatsMonk: show the real product early; use concise feature
    cards and a clear pain-to-solution story.
-   From FinRise: approachable fintech presentation, calm gradients,
    generous whitespace, and a dashboard preview that feels tangible.
-   From Nexus CRM: alternating feature sections, strong hierarchy, FAQ,
    and a clear final CTA.
-   From Pitch: confident short headline, a direct interaction in the
    hero, and a restrained announcement strip if there is a real
    announcement.

### Brand direction

The existing site uses a near-black background and lavender/lilac
typography and controls. Preserve recognizable OnFRA branding rather
than introducing an unrelated green or full-purple identity.

Recommended use:

-   Main background: near-black / charcoal.
-   Primary text: warm white.
-   Secondary text: muted gray.
-   Accent: existing OnFRA lavender.
-   Cards: subtly lighter charcoal with restrained borders.
-   Optional light sections: soft off-white or pale lavender for report
    previews and explanatory content.

Use gradients sparingly. Avoid neon green, excessive glow, crypto coin
imagery, generic stock photos, and decorative blockchain illustrations.

### Typography

-   Large, confident, short hero headline.
-   Highly readable sans-serif for body copy and navigation.
-   Use italic or accent color selectively for one phrase, not whole
    paragraphs.
-   Avoid oversized monospaced type for normal marketing copy. Reserve
    monospace for wallet addresses, transaction hashes, and developer
    snippets.

### Product visuals

The hero must include a **real screenshot or faithful visual capture of
the existing OnFRA app**.

Before building a mockup: 1. Inspect the current app and locate the
existing dashboard, score cards, transaction table, and downloadable
statement UI. 2. Reuse actual screenshots/components where possible. 3.
Do not fabricate real user balances, scores, transaction counts,
testimonials, or report results. 4. If sample data is needed for a
visual preview, label it clearly as illustrative/demo data. 5. Keep the
screenshot legible on desktop and mobile. Do not let it become a tiny
decorative thumbnail.

------------------------------------------------------------------------

## 3. Navigation

Replace the current developer-first navigation:

`Docs · Skills · Pricing · Stats · OnFRA App`

with a user-first navigation:

-   **How it works**
-   **Features**
-   **Pricing**
-   **For organizations** (optional if this destination exists)
-   **Developers** (secondary link)
-   **Get started** (primary CTA)

Recommended desktop layout:

-   Left: OnFRA logo and wordmark.
-   Center/right: How it works, Features, Pricing, Developers.
-   Far right: filled lavender **Analyze my wallet** button.

Do not use "Skills" as a top-level public navigation item. Do not place
Docs as the primary navigation item.

If there is no real organizations page, do not create a dead link. Link
"For organizations" to a relevant existing section or omit it until the
page exists.

Mobile navigation should retain the primary CTA and place secondary
links inside the mobile menu.

------------------------------------------------------------------------

## 4. Hero section --- exact recommended copy

### Eyebrow

`YOUR CRYPTO INCOME, MADE CLEAR`

Alternative if the team wants a more direct income-proof message:

`YOUR WALLET. YOUR INCOME. YOUR FINANCIAL STORY.`

### Main headline

# Make your crypto income count.

This is the recommended headline: short, outcome-led, broad enough to
cover statements and financial intelligence, and not limited to loan
applications.

### Supporting copy

`You earn, get paid and manage money through crypto. OnFRA turns your wallet activity into clear transaction records, income insights and financial reports you can understand and share.`

Optional second sentence for a more explicit pain point:

`Because your financial history shouldn't disappear just because you get paid in crypto.`

### Primary CTA

`Analyze my wallet`

Action: open the existing OnFRA app and start the wallet analysis flow.
Preserve the current app URL and existing routing.

### Secondary CTA

`See how it works`

Action: scroll to the How it works section. Do not use "Book a demo" as
the default consumer CTA unless the product genuinely requires a
sales-led onboarding process.

### Trust/clarity line below CTAs

`Start with a public wallet address. No connection required to explore public activity.`

Only show this if the current app truly supports public-address analysis
without wallet connection. Otherwise use:

`Connect your wallet to explore your onchain financial activity.`

### Hero interaction

If feasible without delaying the redesign, include a wallet-address
input:

-   Placeholder: `Enter a public wallet address`
-   Button: `Analyze wallet`
-   Helper:
    `Start with a public address. You can connect a wallet in the app too.`

The input must validate address format and route to the existing
analysis flow. Do not create a fake score preview or display invented
results on the marketing page.

If wiring the input requires a new backend flow, use one prominent CTA
that opens the existing app rather than creating a nonfunctional form.

### Hero product visual

Show a large real product preview beneath or beside the hero copy.
Prioritize:

-   Financial overview / summary.
-   Income and outgoing activity.
-   Financial health or reputation score, if it is part of the current
    dashboard.
-   A visible transaction statement/report preview.

Use actual app screenshots or existing components. On mobile, stack the
visual beneath the headline and CTA.

### Remove from hero

Remove all of the following from the hero:

-   `ERC-8004 · Celo Mainnet`
-   "On-chain financial reputation agent"
-   "View docs" as the primary CTA
-   "Book a demo" as the default secondary CTA
-   The `.well-known/mcp.json`, `agent-card.json`, `/skills`,
    `/api/capabilities`, `SKILL.md`, and `llms.txt` link row.

These developer discovery links must remain available from the
Developers area or developer documentation, not the consumer hero.

------------------------------------------------------------------------

## 5. Recommended landing-page section order and copy

Use this order. The page should tell one coherent story: user problem →
simple solution → product proof → benefits → trust → action.

### Section 1 --- Hero

Use the exact recommended copy in Section 4.

### Section 2 --- Problem statement

**Eyebrow:** `THE PROBLEM`

**Headline:**
`Your work is real. Your financial history should show it.`

**Body:**

`More people earn through crypto every day. But payments spread across wallets and tokens can be difficult to organize, explain or present as a clear financial record.`

Use three concise problem cards:

1.  **Your income is scattered**
    `Payments arrive across wallets, tokens and different dates.`
2.  **Your records are hard to explain**
    `Raw transaction histories don't tell a clear financial story.`
3.  **Your financial activity is overlooked**
    `People unfamiliar with crypto may not know how to interpret your wallet history.`

Avoid claiming that all banks reject crypto income or that OnFRA
guarantees lender acceptance.

### Section 3 --- Solution / How it works

**Eyebrow:** `HOW IT WORKS`

**Headline:** `From wallet activity to a clearer financial picture.`

Use three numbered steps:

1.  **Add a wallet**
    `Connect your wallet or enter a public wallet address supported by OnFRA.`
2.  **We organize the activity**
    `OnFRA analyzes supported onchain transactions and turns them into understandable financial information.`
3.  **Explore and share your reports**
    `Review your activity, generate reports and download records you can keep or share.`

Use a simple visual progression: wallet → analysis → report. Keep the
explanation nontechnical.

### Section 4 --- Product showcase

**Eyebrow:** `YOUR FINANCES, AT A GLANCE`

**Headline:** `See the story behind every transaction.`

This section should be screenshot-led, not a wall of cards.

Show the real OnFRA dashboard with short callouts for the capabilities
that actually exist:

-   Estimated incoming activity / income.
-   Outgoing activity / spending.
-   Transaction history.
-   Financial health or reputation indicators.
-   Date-range selection, if supported.
-   Downloadable statement.

Suggested supporting copy:

`Go beyond a list of transfers. See what came in, what went out and how your onchain activity changes over time.`

Do not display a metric unless it is currently implemented and correctly
calculated.

### Section 5 --- Benefits / feature cards

**Eyebrow:** `WHAT YOU CAN DO`

**Headline:** `More than a transaction list.`

Use six user-facing feature cards. Keep each card concise.

#### 1. Understand your income

`See estimated income patterns from the activity recorded across your supported wallet history.`

#### 2. Know where your money goes

`Review outgoing transactions and understand how money moves from your wallet.`

#### 3. Download your transaction statement

`Turn wallet activity into a clear, downloadable record with dates, transaction details and amounts.`

#### 4. Understand your financial health

`Explore insights into income consistency, activity patterns and other financial signals.`

#### 5. Build a shareable financial profile

`Bring your onchain financial activity together in a report you can keep and share.`

Use "REP passport" only inside the product or technical documentation,
with a plain-language explanation. Do not make it a headline feature for
first-time visitors.

#### 6. Ask questions about your finances

`Use the OnFRA assistant to explore wallet activity and get explanations of your financial data.`

Only describe chat capabilities that are currently working. Do not imply
that the assistant can access private bank accounts or offchain
financial information unless an integration exists.

### Section 6 --- A section for organizations and AI agents

This section is important for the wider OnFRA vision, but must be
visually and hierarchically secondary to the individual experience.

**Eyebrow:** `FOR TEAMS AND AUTONOMOUS AGENTS`

**Headline:** `The same financial clarity for every wallet.`

**Body:**

`OnFRA also helps organizations review treasury activity and gives AI agents a way to request structured financial information about supported wallets.`

Use two cards:

**Treasury and organizations**

`Organize wallet activity into transaction records and financial reports for your team or treasury.`

CTA: `Explore organization reporting`

Only link to a real destination. If no organization product page exists,
link to the app or omit the CTA.

**AI agents and developers**

`Access OnFRA financial intelligence programmatically through supported APIs and agent integrations.`

CTA: `Explore developer tools`

Link to the existing docs/developer destination.

Do not put REST, MCP, A2A, x402, ERC-8004 or installation commands in
the main consumer feature grid. Those details belong on the developer
page.

### Section 7 --- Supported networks

Do not label this section "Supported chains" in the consumer-facing
page.

**Eyebrow:** `SUPPORTED NETWORKS`

**Headline:** `Your activity, where OnFRA supports it.`

**Body:**

`Start with wallets on the networks currently supported by OnFRA.`

Show Celo Mainnet using the existing Celo logo and brand assets.

Do not imply support for Base, Ethereum or other networks until the
current product actually supports them. The list must reflect the real
app capabilities, not the roadmap.

### Section 8 --- Trust and verification

**Eyebrow:** `TRANSPARENT BY DESIGN`

**Headline:** `Your reports should be easy to inspect.`

**Body:**

`OnFRA uses onchain transaction data to build its reports. Where report verification is available, you can independently check the report's onchain proof.`

Possible trust points, only if supported by the implementation:

-   Public transaction records can be checked on the relevant block
    explorer.
-   Report verification endpoint.
-   Onchain report registration or verification.
-   Clear explanation of the data period and wallet analyzed.

Do not display "official", "bank-approved", "lender-approved" or
"verified income" without evidence and a precise definition of what is
verified.

ERC-8004 Agent ID #9219 may appear in a small technical transparency
detail or the Developers page. It should not be a main consumer trust
headline.

### Section 9 --- Pricing

**Eyebrow:** `SIMPLE PRICING`

**Headline:** `Start free. Pay for deeper insight.`

**Body:**

`Explore your wallet activity first. Pay only when you need more detailed financial reports or advanced analysis.`

The landing page should explain the actual current pricing model, not
invent prices.

Implementation requirements:

-   Inspect the existing pricing page and x402 payment configuration
    before changing any price or payment claim.
-   Preserve current working pricing and payment links unless a separate
    approved pricing decision is supplied.
-   Clearly distinguish free features from paid reports and paid
    analysis.
-   If the current pricing is pay-per-report, say so plainly.
-   Do not advertise subscriptions, credit bundles or recurring plans
    unless they are implemented.
-   Add a CTA: `View pricing`.

Suggested feature distinction, subject to the current implementation:

**Explore for free** - Basic wallet analysis. - Basic transaction
activity. - Basic wallet overview.

**Pay for deeper insight** - Detailed financial reports. - Advanced
financial health analysis. - Paid assistant queries or external-wallet
analysis, if these are still the current billable actions.

The pricing section should not promise free downloads or unlimited usage
unless confirmed by the existing product configuration.

### Section 10 --- FAQ

**Eyebrow:** `QUESTIONS, ANSWERED`

**Headline:** `A few things you should know.`

Use an accessible accordion. Suggested questions and approved answer
direction:

**Do I need to connect my wallet?**

`Not necessarily. If the app supports public-address analysis, you can start by entering a supported public wallet address. Connecting a wallet may be required for account-specific features or actions.`

Adjust this answer to match the actual app flow.

**What does OnFRA analyze?**

`OnFRA analyzes publicly available transaction activity on the networks it supports. The insights depend on the wallet history and data available.`

**Can I use OnFRA to prove my income?**

`OnFRA can organize onchain activity and estimate income patterns from supported wallet data. You can use the resulting reports to explain your onchain activity, but acceptance by a lender or other institution is determined by that institution.`

**Does an OnFRA report guarantee a loan?**

`No. OnFRA does not issue loans or guarantee approval. A lender makes its own decision using its own requirements.`

**Is my wallet activity private?**

`Public blockchain transactions are visible on their respective networks. OnFRA analyzes supported public activity. Do not claim that public blockchain data is private. Explain separately how account data, saved reports and any personal information are handled, based on the actual privacy policy.`

**Which networks are supported?**

`OnFRA currently supports Celo Mainnet.`

Change this answer only when support has actually shipped.

**Can an organization or AI agent use OnFRA?**

`Yes. OnFRA also provides financial reporting capabilities for organizations and programmatic access for supported agent integrations. See the relevant product or developer documentation for current capabilities.`

### Section 11 --- Final CTA

Use a full-width dark/lavender contrast section.

**Headline:** `Make your crypto income count.`

**Body:**

`Get a clearer view of your wallet activity and create financial records you can understand and share.`

**Primary CTA:** `Analyze my wallet`

**Secondary CTA:** `Explore how it works`

### Section 12 --- Footer

Brand description:

`OnFRA turns supported onchain wallet activity into clear transaction records, financial reports and financial insights.`

Consumer links:

-   How it works
-   Features
-   Pricing
-   FAQ
-   Open OnFRA

Developer links, grouped separately:

-   Documentation
-   Agent skills
-   API capabilities
-   MCP manifest
-   Agent card
-   GitHub

Keep technical links available but visually secondary. Do not put raw
machine-readable endpoint URLs in the main footer description.

------------------------------------------------------------------------

## 6. Copy alternatives

Use the recommended hero copy above unless the product owner chooses
another option.

### Alternative headline options

1.  **Make your crypto income count.** --- recommended; broad and
    memorable.
2.  **Your crypto income, made clear.** --- direct and calm.
3.  **Turn wallet activity into financial clarity.** --- broadest
    reporting proposition.
4.  **Your wallet tells a financial story.** --- more emotional, less
    direct.
5.  **Make your onchain finances make sense.** --- approachable but uses
    a technical term.

### Alternative sub-headlines

**Option A --- Recommended**

`You earn, get paid and manage money through crypto. OnFRA turns your wallet activity into clear transaction records, income insights and financial reports you can understand and share.`

**Option B --- Pain-led**

`Your work gets paid in crypto, but proving what you earn can be difficult. OnFRA helps organize your wallet history into clear income insights and financial reports.`

**Option C --- Broader reporting**

`From incoming payments to everyday spending, understand what happens in your wallet. Generate clear statements and financial reports from your supported onchain activity.`

------------------------------------------------------------------------

## 7. What to remove, move or rename from the current page

  ---------------------------------------------------------------------------------------
  Current element                                     Required action
  --------------------------------------------------- -----------------------------------
  `ERC-8004 · Celo Mainnet` hero eyebrow              Remove from consumer hero

  `On-chain financial reputation agent`               Replace with
                                                      `Make your crypto income count.`

  Technical hero description                          Replace with user-focused
                                                      supporting copy

  Feature pills                                       Replace with concise benefit
                                                      language

  `View docs` primary CTA                             Replace with `Analyze my wallet`

  `Book a demo` secondary CTA                         Replace with `See how it works`

  Machine-readable endpoint row                       Remove from hero; move to
                                                      Developers

  `A financial reputation from your wallet address`   Replace with
                                                      `More than a transaction list.`

  Mixed user/agent/open-protocol feature cards        Separate consumer benefits from
                                                      developer features

  `For you` card                                      Remove; the whole consumer page is
                                                      already for the user

  `For agents` card                                   Move to secondary agent section /
                                                      Developers

  `Open protocol` card                                Move to Developers

  Prominent builder terminal                          Move to `/developers` or existing
                                                      docs page

  `Supported chains`                                  Rename to `Supported networks`

  `Two surfaces, one engine`                          Remove

  `app.onfra` / `onfra` engineering explanation       Remove from consumer landing page

  Footer "infrastructure for Celo wallets"            Replace with the brand description
                                                      above

  ERC-8004 Agent ID in footer                         Move to technical transparency /
                                                      Developers

  Raw MCP and agent-card links in footer              Group under Developers
  ---------------------------------------------------------------------------------------

Do not delete or break any existing developer endpoints, documentation
routes, agent skills, APIs, or x402 integrations. This is a public-site
information architecture and copy change, not a request to remove the
underlying infrastructure.

------------------------------------------------------------------------

## 8. Interaction and implementation requirements

1.  **Preserve existing app destinations.** The primary CTA must open
    the current working OnFRA app. Do not guess or replace the app URL.
2.  **Preserve current analytics and conversion tracking** if already
    installed.
3.  **Preserve SEO metadata** where relevant, but update title,
    description and social preview copy to the new positioning.
4.  **Use semantic headings** with one H1, followed by ordered H2/H3
    sections.
5.  **Make the page responsive.** Prioritize mobile layout, legible
    dashboard previews, large tap targets and a working mobile
    navigation.
6.  **Accessibility:** sufficient text contrast, keyboard-accessible
    navigation, visible focus states, accessible accordion controls,
    meaningful image alt text and reduced-motion support.
7.  **Performance:** optimize screenshots, avoid unnecessary animation
    libraries, lazy-load below-the-fold visuals and prevent layout
    shift.
8.  **Do not introduce dead links.** Inspect the current route structure
    before wiring navigation and CTAs.
9.  **Do not replace working product logic.** The requested work is the
    marketing site UI, wording, section order and links.
10. **Do not build a fake wallet analyzer.** Only wire a wallet input if
    it can use the existing app analysis flow.
11. **Keep developer discovery intact.** Move it to a clear Developers
    destination rather than deleting it.
12. **Do not add fabricated testimonials, partner logos, user counts,
    star ratings, loan approvals or financial performance statistics.**

------------------------------------------------------------------------

## 9. SEO and social metadata

Suggested page title:

`OnFRA — Crypto Income Insights, Wallet Statements & Financial Reports`

Suggested meta description:

`Understand your crypto income and wallet activity. OnFRA turns supported onchain transactions into clear statements, financial reports and financial insights.`

Suggested social headline:

`Make your crypto income count.`

Suggested social description:

`Turn wallet activity into transaction statements, income insights and financial reports you can understand and share.`

Use the existing OnFRA logo and a real product screenshot for the social
image if available.

------------------------------------------------------------------------

## 10. Acceptance criteria

The redesign is complete when:

-   A first-time visitor can understand what OnFRA does within five
    seconds.
-   The hero speaks to a crypto earner, not a developer or lender.
-   The primary CTA opens the existing app and works.
-   The hero shows a real product visual or a clearly labelled
    illustrative preview.
-   Transaction statements and financial reports are prominent product
    benefits.
-   Financial reputation and credit-related functionality remain
    available but are not the only reason to use OnFRA.
-   Developer content is still accessible but no longer dominates the
    consumer landing page.
-   Supported network claims match the actual product.
-   Pricing copy matches the existing payment configuration.
-   No fabricated metrics, testimonials, approvals or unsupported claims
    appear.
-   The page works on mobile and desktop.
-   Existing app, API, documentation, agent and x402 functionality
    remains intact.

------------------------------------------------------------------------

## 11. Recommended execution order for the coding agent

1.  Inspect `onfra-site/src/app/page.tsx`, its components, styles,
    assets, routes and current navigation.
2.  Inspect the existing app screenshots or UI assets and select the
    most useful real dashboard/statement visual.
3.  Inspect the current app URL, pricing page, payment configuration,
    supported network list and privacy policy. Do not assume any of
    these.
4.  Implement the new navigation and hero first.
5.  Rebuild the landing-page sections in the order specified above.
6.  Move developer-facing content into the existing Developers/docs
    destination. If no dedicated route exists, create a clearly
    separated Developers section/page without breaking existing docs.
7.  Update footer, SEO metadata and social preview.
8.  Test all links, CTA routing, mobile navigation, responsive layouts,
    keyboard navigation and page performance.
9.  Report which copy/claims were adjusted because the corresponding
    capability or route could not be verified in the codebase.

### Final instruction

**Do not rebuild OnFRA. Do not redesign the app dashboard as part of
this task. Do not remove existing infrastructure.**

This task is specifically to redesign the **public landing page** so the
first audience sees a useful financial product: understand wallet
activity, create transaction statements, explore income insights and
generate financial reports.

The product should feel simple to an individual crypto earner while
leaving a clear path for organizations, AI agents and developers to
discover the deeper capabilities.
