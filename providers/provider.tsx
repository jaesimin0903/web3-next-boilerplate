"use client";

import { Web3Provider } from "./Web3Provider";
import { RainbowKitWrapper } from "./RainbowKitWrapper";
import { useSyncExternalStore } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";
import { ModalProvider } from "@/components/modal/ModalProvider";

import { ThemeProvider } from "./ThemeProvider";

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function Provider({ children }: { children: React.ReactNode }) {
  const mounted = useMounted();

  if (!mounted) return null;

  return (
    <Web3Provider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <RainbowKitWrapper>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="relative flex flex-col flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
          <ModalProvider />
        </RainbowKitWrapper>
      </ThemeProvider>
    </Web3Provider>
  );
}
