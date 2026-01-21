import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { http } from "viem";
import { CHAINS } from "@/contracts/contract";

export const config = getDefaultConfig({
  appName: "Web3 Next Boilerplate",
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "",
  chains: CHAINS,
  transports: Object.fromEntries(CHAINS.map((chain) => [chain.id, http()])),
  ssr: true,
});
