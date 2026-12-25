// Zero-dependency Node.js 18+ ESM client for Celo L2 (eip155:42220) pre-settlement compliance & Self Agent ID guard
export const CELO_MAINNET_CONTRACTS = Object.freeze({
  chainId: 42220,
  caip2: "eip155:42220",
  circleUsdc: "0xcebA9300f2b948710d2653dD7B07f33A8B32118C",
  tetherUsdt: "0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e",
  celoUsdm: "0x765DE816845861e75A25fCA122bb6898B8B1282a",
  selfAgentRegistry: "0xaC3DF9ABf80d0F5c020C06B04Cced27763355944",
  preflightAttestationRegistry: "0x7fd18ec94988979ea9715e23150ad3fc02bd73e5",
});

export function isValidEvmAddress(addr) {
  return typeof addr === "string" && /^0x[0-9a-fA-F]{40}$/.test(addr.trim());
}

export async function checkCeloAgentPreflight(opts = {}) {
  const wallet = String(opts.wallet || "").trim();
  if (!isValidEvmAddress(wallet)) {
    throw new Error(`Invalid Celo EVM wallet address: ${wallet}`);
  }
  const fetchFn = opts.fetchImpl || globalThis.fetch;
  const base = String(opts.apiBaseUrl || "https://api.skdatalabs.com").replace(/\/+$/, "");
  const url = `${base}/v1/celo/preflight?wallet=${encodeURIComponent(wallet)}`;
  const resp = await fetchFn(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      ...(opts.selfHeaders || {}),
    },
  });
  if (!resp.ok) {
    throw new Error(`Celo preflight HTTP ${resp.status}`);
  }
  const data = await resp.json();
  if (opts.requireSelfAgentId && !data?.agentIdentity?.hasSelfAgentIdSoulboundNft) {
    return { ...data, verdict: "BLOCK", blockedReason: "MISSING_SELF_AGENT_ID_SOULBOUND_NFT" };
  }
  return data;
}
