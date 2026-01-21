// contract 의 주소 및 ABI 관리

import { type Address } from "viem";
import { soneium, soneiumMinato } from "viem/chains";

export type ChainId = number;

export const CHAINS = [soneium, soneiumMinato] as const;
export const CHAIN_IDS = CHAINS.map((chain) => chain.id);

/**
 * Zero Address 상수 - 미배포/미사용 컨트랙트 표시용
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
 * 체인별 컨트랙트 주소 조회
 */
export function getContractAddress(chainId: ChainId, contractName: keyof ContractAddresses): Address {
  const addresses = CONTRACTS_ADDRESS[chainId];
  if (!addresses) {
    throw new Error(`Chain ${chainId} not supported`);
  }
  return addresses[contractName];
}