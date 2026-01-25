import { isAddress, formatUnits, type Address } from "viem";

/**
 * Format an address to a shortened form (e.g., 0x1234...5678)
 */
export function formatAddress(address: string, chars = 4): string {
  if (!address) return "";
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

/**
 * Format a token amount with proper decimals
 */
export function formatTokenAmount(
  amount: bigint | string | number,
  decimals = 18,
  displayDecimals = 4
): string {
  const value = typeof amount === "bigint" ? amount : BigInt(amount);
  const formatted = formatUnits(value, decimals);
  const num = parseFloat(formatted);

  if (num === 0) return "0";
  if (num < 0.0001) return "<0.0001";

  return num.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: displayDecimals,
  });
}

/**
 * Check if a string is a valid Ethereum address
 */
export function isValidAddress(address: string): address is Address {
  return isAddress(address);
}
