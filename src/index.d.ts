export interface CeloPreflightOptions {
  wallet: string;
  apiBaseUrl?: string;
  requireSelfAgentId?: boolean;
  selfHeaders?: Record<string, string>;
  fetchImpl?: typeof fetch;
}

export interface CeloPreflightResult {
  ok: boolean;
  network: string;
  chainId: number;
  wallet: string;
  verdict: "ALLOW" | "BLOCK";
  blockedReason?: string;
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

export declare const CELO_MAINNET_CONTRACTS: Readonly<{
  chainId: 42220;
  caip2: "eip155:42220";
  circleUsdc: string;
  tetherUsdt: string;
  celoUsdm: string;
  selfAgentRegistry: string;
  preflightAttestationRegistry: string;
}>;

export declare function isValidEvmAddress(addr: string): boolean;
export declare function checkCeloAgentPreflight(opts: CeloPreflightOptions): Promise<CeloPreflightResult>;
