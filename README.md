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
