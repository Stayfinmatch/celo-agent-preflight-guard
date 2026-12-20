# celo-agent-preflight-guard

Deterministic pre-settlement compliance, stablecoin freeze inspection, and **Self Agent ID (`SAID`)** verification middleware for autonomous AI agents operating on **Celo Mainnet (`eip155:42220`)**.

Built by [SK Data Labs](https://skdatalabs.com) (`ERC-8004` Agent `#1234430`) as open-source MIT infrastructure for the Celo AI & Agent Economy.

## Why Celo Agents Need Pre-Settlement Preflight

Autonomous agents settling payments on Celo L2 using **Circle Native USDC** (`0xcebA9300f2b948710d2653dD7B07f33A8B32118C`), **Tether Native USDt** (`0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e`, fee-currency enabled), or **USDm** (`0x765DE816845861e75A25fCA122bb6898B8B1282a`) face three silent failure modes when transacting without human review:

1. **Frozen or Blacklisted Counterparties**: Transfers to blacklisted `USDC` addresses revert on-chain, while transfers to frozen `USDt` recipients can trap operational liquidity.
2. **Sybil / Unverified Counterparty Agents**: Counterparty endpoints without a soulbound **Self Agent ID** (`0xaC3DF9ABf80d0F5c020C06B04Cced27763355944`) or `ERC-8004` registration expose treasuries to spoofed agent services.
3. **OFAC SDN Sanctions Exposure**: Direct wallet screening against 26,300+ US Treasury OFAC SDN records with deterministic `SHA-256` evidence hashes.

## Live Production Endpoint (Zero-Auth Preflight on Celo Mainnet)

```bash
curl -s "https://api.skdatalabs.com/v1/celo/preflight?wallet=0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A" | jq .
```

## Quickstart (TypeScript / Node.js 18+)

```ts
import { checkCeloAgentPreflight } from "./src/index";

const res = await checkCeloAgentPreflight({
  wallet: "0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A",
  requireSelfAgentId: false,
});

if (res.verdict !== "ALLOW") {
  throw new Error(`Celo transfer blocked: ${JSON.stringify(res)}`);
}
```

## Architecture

- **`src/index.ts`**: Zero-dependency TypeScript client + direct Celo JSON-RPC (`https://forno.celo.org`) fallback checking `CELO_USDC.isBlacklisted`, `CELO_USDT.isBlackListed`, and `SelfAgentRegistry.balanceOf` (`0xaC3DF9ABf80d0F5c020C06B04Cced27763355944`), plus `@selfxyz/agent-sdk` signed header forwarding (`x-self-agent-address`, `x-self-agent-signature`, `x-self-agent-timestamp`).
- **`contracts/PreflightAttestationRegistry.sol`**: Gas-minimal Celo L2 contract recording immutable `SHA-256` preflight verdicts (`PreflightAttested` event) before agent payout execution.
- **MCP Integration**: Compatible with [`skdatalabs-b2b-mcp`](https://www.npmjs.com/package/skdatalabs-b2b-mcp) (42 tools, 3,075+ npm downloads).

## License

MIT

## Unified Pricing & Turnkey Dataset Packs (Single Source of Truth)

| Plan / Pack | Price | Included Monthly Quota & Deliverables | Instant Checkout (Card or Web3) |
| :--- | :---: | :--- | :--- |
| **Free Preview** | **$0** | **3 live masked B2B previews/mo** (no key needed) + **25 sandbox calls/mo** (`skv_live_...`) | [Get Free Sandbox Key](https://api.skdatalabs.com/clay) |
| **Starter API** | **$29/mo** | **500 full unmasked calls/mo** across all KYB, IBAN, 9-chain USDT Freeze & B2B endpoints + 25 D1 watched vendors | [Unlock Starter ($29)](https://whop.com/sk-data-labs/supplier-iban-invoice-firewall) |
| **Turnkey B2B CSV Pack** | **$49/mo**<br>*(or $79 1-time)* | **Full Unmasked CSV Exports** (*US FMCSA Freight Brokers* & *SEC Form D Funded Startups*) + **2,500 B2B batches/mo** + Clay Webhook | [Unlock CSV Vault ($49)](https://whop.com/checkout/plan_Ke9MbJdfGpeUo) · [1-Time Kit ($79)](https://whop.com/checkout/plan_xnkYt9ZgHUTUA) |
| **Growth All-in-One** | **$99/mo** | **2,500 full KYB + B2B API calls/mo** + **BOTH Weekly FMCSA & SEC Form D CSV Drops** + 200 D1 watched vendors | [Upgrade Growth ($99)](https://api.skdatalabs.com/packs#checkout) |
| **Scale / x402 Agents** | **$299/mo**<br>*(or $0.01–$0.22)* | **10,000 API calls/mo** + 2,000 D1 monitors, or headless pay-per-call **x402 USDC** on Base & Solana | [Scale & Web3 2-Sec Unlock](https://api.skdatalabs.com/packs#checkout) |

> **2-Second Non-Custodial Web3 Activation (Zero Signup):** Send `$29`, `$49`, `$99`, or `$299` USDC/USDT on **Base / Ethereum / BNB / Arbitrum** (`0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A`) or **TRON TRC-20** (`TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P`) and paste your `txHash` at **[api.skdatalabs.com/packs](https://api.skdatalabs.com/packs)** (or `POST /v1/billing/verify-tx`).

<!-- SKDL_V72_SUPER_FUNNEL_CTA_START -->
## Pay with x402 v2 (`$0.05` Flat) or `$5` Agent Micro-Pack (`150` Calls)

- **Autonomous Agent Manifest:** [`https://api.skdatalabs.com/.well-known/agent-funnel.json`](https://api.skdatalabs.com/.well-known/agent-funnel.json)
- **Single-Call x402 v2 (`$0.05` flat, zero API key):** Base EIP-3009 USDC & Solana SPL USDC across all KYB & B2B routes (`?sample=1` for free preview).
- **`$5` Agent Micro-Pack (`150` unmasked calls · `$0.033/call`) & `$49` B2B CSV Packs:** Send `$5` or `$49` USDC/USDT on Base/ETH/BNB/Arbitrum (`0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A`), Solana (`4GhPjVaGdArELrHXrVRFNAHSJUiNc4ATM7bhb2gA1Z1p`), or TRON (`TZ2ueDzhLTuYEBceS9QpSYTXJicFMBWh4P`) -> `POST https://api.skdatalabs.com/v1/billing/verify-tx` with `planId: "micro_150"` (or card checkout at [`api.skdatalabs.com/packs`](https://api.skdatalabs.com/packs)).
- **Focused MCP Endpoints:** KYB Firewall `https://api.skdatalabs.com/mcp/kyb` · B2B Datasets `https://api.skdatalabs.com/mcp/b2b` · SKArbitra Zero-Custody Quant Router (`$0` API fee, `0 bps` Polymarket surcharge) `https://polymarket-intel-x402.injured187.workers.dev/mcp`.
<!-- SKDL_V72_SUPER_FUNNEL_CTA_END -->
