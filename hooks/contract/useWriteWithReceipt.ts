import { CHAIN_IDS } from "@/contracts/contract";
import { useCallback, useEffect, useRef } from "react";

import type { Abi, TransactionReceipt } from "viem";
import { useAccount, useChainId, useWaitForTransactionReceipt, useWriteContract } from "wagmi";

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
  const { chainId: accountChainId } = useAccount();
  const chainId = useChainId();
  const { writeContract, data: transactionHash, isPending, error: writeError } = useWriteContract();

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
    (args?: WriteContractArgsParams) => {
      if (!(CHAIN_IDS as readonly number[]).includes(chainId)) {
        onErrorRef.current?.({
          transactionHash: undefined,
          error: new Error(`Invalid Chain: Current chain ${chainId} is not in the allowed list`),
        });
        return;
      }

      if (!address) {
        onErrorRef.current?.({
          transactionHash: undefined,
          error: new Error(`Invalid Address: Address is undefined`),
        });
        return;
      }

      if (chainId !== accountChainId) {
        onErrorRef.current?.({
          transactionHash: undefined,
          error: new Error(`Wallet is connected to the wrong network. Please switch to ${chainId}`),
        });
        return;
      }

      try {
        writeContract({
          address,
          abi,
          functionName,
          ...(args ? { args } : {}),
        });
      } catch (error) {
        onErrorRef.current?.({ transactionHash: undefined, error });
      }
    },
    [abi, address, functionName, writeContract, chainId, accountChainId]
  );

  useEffect(() => {
    if (!transactionHash || !receipt || !isConfirmed) {
      return;
    }

    onSuccessRef.current?.({ transactionHash, receipt });
  }, [isConfirmed, receipt, transactionHash]);

  useEffect(() => {
    if (writeError) {
      onErrorRef.current?.({ transactionHash: undefined, error: writeError });
    }
  }, [writeError]);

  useEffect(() => {
    if (!transactionHash || !receiptError) {
      return;
    }

    onErrorRef.current?.({ transactionHash, error: receiptError });
  }, [transactionHash, receiptError]);

  return {
    execute,
    transactionHash,
    isPending,
    isConfirming,
    isConfirmed,
    receipt,
  };
};
