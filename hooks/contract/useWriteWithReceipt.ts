import { CHAIN_IDS } from "@/contracts/contract";
import { useCallback, useEffect, useRef } from "react";

import type { Abi, TransactionReceipt } from "viem";
import {
  useAccount,
  useChainId,
  usePublicClient,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";

type WriteContractArgs = Parameters<ReturnType<typeof useWriteContract>["writeContract"]>[0];
type WriteContractArgsParams = WriteContractArgs["args"];

type UseWriteWithReceiptConfig = {
  address?: WriteContractArgs["address"];
  abi: Abi;
  functionName: WriteContractArgs["functionName"];
  onSuccess?: (params: { transactionHash: `0x${string}`; receipt: TransactionReceipt }) => void;
  onError?: (params: { transactionHash: `0x${string}` | undefined; error: unknown }) => void;
};

export const useWriteWithReceipt = ({
  address,
  abi,
  functionName,
  onSuccess,
  onError,
}: UseWriteWithReceiptConfig) => {
  const { address: userAddress, chainId: accountChainId } = useAccount();
  const chainId = useChainId();
  const publicClient = usePublicClient();
  const {
    writeContract,
    data: transactionHash,
    isPending,
    error: writeError,
    reset: resetWrite,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
    data: receipt,
    error: receiptError,
  } = useWaitForTransactionReceipt({
    hash: transactionHash,
  });

  const onSuccessRef = useRef(onSuccess);
  useEffect(() => {
    onSuccessRef.current = onSuccess;
  }, [onSuccess]);

  const onErrorRef = useRef(onError);
  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  const execute = useCallback(
    async (args?: WriteContractArgsParams, options?: { value?: bigint }) => {
      if (!(CHAIN_IDS as readonly number[]).includes(chainId)) {
        console.error("[WriteWithReceipt] Chain validation failed:", { chainId, allowed: CHAIN_IDS });
        onErrorRef.current?.({
          transactionHash: undefined,
          error: new Error(`Invalid Chain: Current chain ${chainId} is not in the allowed list`),
        });
        return;
      }

      if (!address) {
        console.error("[WriteWithReceipt] Address undefined");
        onErrorRef.current?.({
          transactionHash: undefined,
          error: new Error(`Invalid Address: Address is undefined`),
        });
        return;
      }

      if (chainId !== accountChainId) {
        console.error("[WriteWithReceipt] Network mismatch:", {
          expected: chainId,
          actual: accountChainId,
        });
        onErrorRef.current?.({
          transactionHash: undefined,
          error: new Error(`Wallet is connected to the wrong network. Please switch to ${chainId}`),
        });
        return;
      }

      // Pre-validate with simulateContract to catch reverts before sending tx
      let gasEstimate: bigint | undefined;
      if (publicClient) {
        try {
          await publicClient.simulateContract({
            account: userAddress,
            address,
            abi,
            functionName,
            ...(args ? { args } : {}),
            ...(options?.value != null ? { value: options.value } : {}),
          });
          // Estimate gas explicitly to avoid null gasLimit from RPC during writeContract
          // Add 30% buffer to prevent out-of-gas on batch operations (e.g. 10x gacha pull)
          const rawGas = await publicClient.estimateContractGas({
            account: userAddress,
            address,
            abi,
            functionName,
            ...(args ? { args } : {}),
            ...(options?.value != null ? { value: options.value } : {}),
          });
          gasEstimate = (rawGas * BigInt(140)) / BigInt(100);
        } catch (simError) {
          console.error("[WriteWithReceipt] Simulation failed:", simError);
          onErrorRef.current?.({ transactionHash: undefined, error: simError });
          return;
        }
      }

      try {
        writeContract({
          address,
          abi,
          functionName,
          ...(args ? { args } : {}),
          ...(options?.value != null ? { value: options.value } : {}),
          ...(gasEstimate ? { gas: gasEstimate } : {}),
        });
      } catch (error) {
        console.error("[WriteWithReceipt] writeContract error:", error);
        onErrorRef.current?.({ transactionHash: undefined, error });
      }
    },
    [abi, address, functionName, writeContract, chainId, accountChainId, publicClient, userAddress],
  );

  useEffect(() => {
    if (!transactionHash || !receipt || !isConfirmed) {
      return;
    }

    onSuccessRef.current?.({ transactionHash, receipt });
  }, [isConfirmed, receipt, transactionHash]);

  useEffect(() => {
    if (writeError) {
      console.error("[WriteWithReceipt] Write error:", writeError);
      onErrorRef.current?.({ transactionHash: undefined, error: writeError });
    }
  }, [writeError]);

  useEffect(() => {
    if (!transactionHash || !receiptError) {
      return;
    }

    console.error("[WriteWithReceipt] Receipt error:", receiptError);
    onErrorRef.current?.({ transactionHash, error: receiptError });
  }, [transactionHash, receiptError]);

  return {
    execute,
    transactionHash,
    isPending,
    isConfirming,
    isConfirmed,
    receipt,
    reset: resetWrite,
  };
};
