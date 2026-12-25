# `celo-agent-preflight-guard` — Celo L2 (`eip155:42220`) Pre-Settlement & Self Agent ID Guard

Deterministic pre-settlement compliance, stablecoin freeze inspection (`USDC` / `USDt` / `USDm`), and **Self Agent ID (`SAID`)** verification middleware for autonomous AI agents operating on **Celo Mainnet (`eip155:42220`)**.

Built by [SK Data Labs](https://skdatalabs.com) (`ERC-8004` Agent `#1234430`, [Karma GAP Profile](https://www.karmahq.org/project/sk-data-labs)) as open-source MIT infrastructure for the Celo AI & Agent Economy.

## Verified Celo Mainnet (`42220`) On-Chain Deployments & Live Endpoint

- **Deployed `PreflightAttestationRegistry` Contract (Celoscan)**: [`0x7fd18ec94988979ea9715e23150ad3fc02bd73e5`](https://celoscan.io/address/0x7fd18ec94988979ea9715e23150ad3fc02bd73e5)
- **Live Celo Mainnet SHA-256 Preflight Attestation Transactions**:
  - Attestation Tx #1 (Circle Native `USDC`): [`0x85952d0499c19ee1b381d2a7ee05c720cb230812a450f0f692f2a89b74ab5001`](https://celoscan.io/tx/0x85952d0499c19ee1b381d2a7ee05c720cb230812a450f0f692f2a89b74ab5001)
  - Attestation Tx #2 (Tether Native `USDt`): [`0xb62c05edd7f80731055225f5fc8dbdf00934bc30dca9a7d16aeb31e343d79f35`](https://celoscan.io/tx/0xb62c05edd7f80731055225f5fc8dbdf00934bc30dca9a7d16aeb31e343d79f35)
  - Attestation Tx #3 (Celo `USDm` Mento): [`0x99b3d664409603a0882327a520fd4efcc94e7cbf3b6d6ca194a72b261ea74595`](https://celoscan.io/tx/0x99b3d664409603a0882327a520fd4efcc94e7cbf3b6d6ca194a72b261ea74595)
- **Live Zero-Key Celo Mainnet RPC Preflight Endpoint (`<300ms`)**:
  `https://api.skdatalabs.com/v1/celo/preflight?wallet=0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A`

## Why Celo Agents Need Pre-Settlement Preflight

Autonomous agents settling payments on Celo L2 using **Circle Native USDC** (`0xcebA9300f2b948710d2653dD7B07f33A8B32118C`), **Tether Native USDt** (`0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e`, fee-currency enabled), or **USDm** (`0x765DE816845861e75A25fCA122bb6898B8B1282a`) face three silent failure modes when transacting without human review:

1. **Frozen or Blacklisted Counterparties**: Transfers to blacklisted `USDC` addresses revert on-chain, while transfers to frozen `USDt` recipients trap operational liquidity.
2. **Sybil / Unverified Counterparty Agents**: Counterparty endpoints without a soulbound **Self Agent ID** (`0xaC3DF9ABf80d0F5c020C06B04Cced27763355944`) or `ERC-8004` registration expose treasuries to spoofed agent services.
3. **OFAC SDN Sanctions Exposure**: Direct wallet screening against 26,300+ consolidated OFAC SDN records with deterministic `SHA-256` evidence hashes.

## Quick Verification & Unit Tests (`5/5` Node TAP Tests)

Query the live Celo Mainnet preflight API directly:

```bash
curl -fsSL -w "\n" "https://api.skdatalabs.com/v1/celo/preflight?wallet=0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A"
```

Clone and run the zero-dependency Node.js 18+ unit test suite:

```bash
(rm -rf /tmp/celo-guard-verify && git clone -q https://github.com/Stayfinmatch/celo-agent-preflight-guard.git /tmp/celo-guard-verify && cd /tmp/celo-guard-verify && npm test && rm -rf /tmp/celo-guard-verify)
```

## Programmatic Usage (ESM / TypeScript, Node.js `>=18`)

```js
import { checkCeloAgentPreflight } from "./src/index.mjs";

const res = await checkCeloAgentPreflight({
  wallet: "0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A",
  requireSelfAgentId: false,
});

if (res.verdict !== "ALLOW") {
  throw new Error(`Celo transfer blocked: ${JSON.stringify(res)}`);
}
```

## Architecture

- **`src/index.mjs` & `src/index.d.ts`**: Zero-dependency Node.js ESM client checking `CELO_USDC.isBlacklisted`, `CELO_USDT.isBlackListed`, and `SelfAgentRegistry.balanceOf` (`0xaC3DF9ABf80d0F5c020C06B04Cced27763355944`), with optional `requireSelfAgentId` fail-closed enforcement.
- **`contracts/PreflightAttestationRegistry.sol`**: Gas-minimal Celo L2 contract deployed at `0x7fd18ec94988979ea9715e23150ad3fc02bd73e5` recording immutable `SHA-256` preflight verdicts (`PreflightAttested` event).
- **MCP Integration**: Compatible with [`skdatalabs-b2b-mcp`](https://www.npmjs.com/package/skdatalabs-b2b-mcp) (`https://kyb.skdatalabs.com/mcp`).

## License

MIT (`LICENSE`)
