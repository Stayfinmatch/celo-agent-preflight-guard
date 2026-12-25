import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CELO_MAINNET_CONTRACTS, isValidEvmAddress, checkCeloAgentPreflight } from "../src/index.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

test("Celo Mainnet (42220) contract constants match verified on-chain deployments", () => {
  assert.equal(CELO_MAINNET_CONTRACTS.chainId, 42220);
  assert.equal(CELO_MAINNET_CONTRACTS.caip2, "eip155:42220");
  assert.equal(CELO_MAINNET_CONTRACTS.circleUsdc, "0xcebA9300f2b948710d2653dD7B07f33A8B32118C");
  assert.equal(CELO_MAINNET_CONTRACTS.tetherUsdt, "0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e");
  assert.equal(CELO_MAINNET_CONTRACTS.celoUsdm, "0x765DE816845861e75A25fCA122bb6898B8B1282a");
  assert.equal(CELO_MAINNET_CONTRACTS.selfAgentRegistry, "0xaC3DF9ABf80d0F5c020C06B04Cced27763355944");
  assert.equal(CELO_MAINNET_CONTRACTS.preflightAttestationRegistry, "0x7fd18ec94988979ea9715e23150ad3fc02bd73e5");
});

test("isValidEvmAddress validates 20-byte 0x hex addresses strictly", () => {
  assert.equal(isValidEvmAddress("0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A"), true);
  assert.equal(isValidEvmAddress("not-an-address"), false);
});

test("checkCeloAgentPreflight enforces requireSelfAgentId policy when soulbound NFT is absent", async () => {
  const mockFetch = async () => ({
    ok: true,
    status: 200,
    async json() {
      return {
        ok: true,
        network: "celo-mainnet",
        chainId: 42220,
        wallet: "0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A",
        verdict: "ALLOW",
        agentIdentity: {
          selfAgentIdRegistry: CELO_MAINNET_CONTRACTS.selfAgentRegistry,
          hasSelfAgentIdSoulboundNft: false,
          selfAgentIdBalance: 0,
          erc8004AgentId: 1234430,
        },
        ofacSanctions: { sanctioned: false, matchesCount: 0 },
      };
    },
  });

  const allowRes = await checkCeloAgentPreflight({
    wallet: "0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A",
    requireSelfAgentId: false,
    fetchImpl: mockFetch,
  });
  assert.equal(allowRes.verdict, "ALLOW");

  const blockRes = await checkCeloAgentPreflight({
    wallet: "0xFDdE13D4E1503aB8b559681509F9Ab3Cf5F1cF6A",
    requireSelfAgentId: true,
    fetchImpl: mockFetch,
  });
  assert.equal(blockRes.verdict, "BLOCK");
  assert.equal(blockRes.blockedReason, "MISSING_SELF_AGENT_ID_SOULBOUND_NFT");
});

test("Solidity PreflightAttestationRegistry contract and MIT LICENSE are present", () => {
  const sol = fs.readFileSync(path.join(rootDir, "contracts/PreflightAttestationRegistry.sol"), "utf8");
  const lic = fs.readFileSync(path.join(rootDir, "LICENSE"), "utf8");
  assert.equal(sol.includes("contract PreflightAttestationRegistry"), true);
  assert.equal(lic.includes("MIT License"), true);
});

test("repository source contains zero private-key variables or retired domains", () => {
  const readme = fs.readFileSync(path.join(rootDir, "README.md"), "utf8");
  const src = fs.readFileSync(path.join(rootDir, "src/index.mjs"), "utf8");
  for (const bad of ["PRIVATE_" + "KEY", "workers." + "dev", "verify-" + "tx", "redeem-" + "tx"]) {
    assert.equal(readme.includes(bad), false, `Forbidden string in README: ${bad}`);
    assert.equal(src.includes(bad), false, `Forbidden string in src: ${bad}`);
  }
});
