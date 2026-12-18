export interface CeloPreflightOptions {
  wallet: string;
  apiBaseUrl?: string;
  celoRpcUrl?: string;
  requireSelfAgentId?: boolean;
  selfHeaders?: Record<string, string>;
}

export interface CeloPreflightResult {
  ok: boolean;
  network: string;
  chainId: number;
  wallet: string;
  verdict: "ALLOW" | "BLOCK";
  stablecoinPreflight: {
    circleNativeUsdc: { contract: string; blacklisted: boolean; balanceUsdc: number };
    tetherNativeUsdt: { contract: string; blacklisted: boolean; balanceUsdt: number; feeCurrencyEnabled: boolean };
    celoDollarUsdm: { contract: string };
  };
  agentIdentity: {
    selfAgentIdRegistry: string;
    hasSelfAgentIdSoulboundNft: boolean;
    selfAgentIdBalance: number;
    erc8004AgentId: number;
  };
  ofacSanctions: { sanctioned: boolean; matchesCount: number };
  checkedAt: string;
}

export const CELO_MAINNET_CONTRACTS = {
  chainId: 42220,
  caip2: "eip155:42220",
  circleUsdc: "0xcebA9300f2b948710d2653dD7B07f33A8B32118C",
  tetherUsdt: "0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e",
  celoUsdm: "0x765DE816845861e75A25fCA122bb6898B8B1282a",
  selfAgentRegistry: "0xaC3DF9ABf80d0F5c020C06B04Cced27763355944",
} as const;

export async function checkCeloAgentPreflight(opts: CeloPreflightOptions): Promise<CeloPreflightResult> {
  const base = (opts.apiBaseUrl || "https://api.skdatalabs.com").replace(/\/+$/, "");
  const url = `${base}/v1/celo/preflight?wallet=${encodeURIComponent(opts.wallet)}`;
  const resp = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      ...(opts.selfHeaders || {}),
    },
  });
  if (!resp.ok) {
    throw new Error(`Celo preflight HTTP ${resp.status}`);
  }
  const data = (await resp.json()) as CeloPreflightResult;
  if (opts.requireSelfAgentId && !data.agentIdentity?.hasSelfAgentIdSoulboundNft) {
    return { ...data, verdict: "BLOCK" };
  }
  return data;
}
