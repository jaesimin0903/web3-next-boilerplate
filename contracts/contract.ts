// Contract address and ABI management

import { type Address } from "viem";
import { soneium, soneiumMinato } from "viem/chains";

export type ChainId = number;

export const CHAINS = [soneium, soneiumMinato] as const;
export const CHAIN_IDS = CHAINS.map((chain) => chain.id);

/**
 * Zero Address constant - for undeployed/unused contracts
 */
export const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000" as Address;

export type ContractAddresses = {
  MainContract: Address;
};

export const CONTRACTS_ADDRESS: Record<ChainId, ContractAddresses> = {
  [soneium.id]: {
    MainContract: ZERO_ADDRESS,
  },
  [soneiumMinato.id]: {
    MainContract: ZERO_ADDRESS,
  },
};

/**
 * Get contract address by chain
 */
export function getContractAddress(chainId: ChainId, contractName: keyof ContractAddresses): Address {
  const addresses = CONTRACTS_ADDRESS[chainId];
  if (!addresses) {
    throw new Error(`Chain ${chainId} not supported`);
  }
  return addresses[contractName];
}
