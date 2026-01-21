"use client";

import { Web3Provider } from "./Web3Provider";
import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";
import { ModalProvider } from "@/components/modal/ModalProvider";

import { ThemeProvider } from "./ThemeProvider";

export default function Provider({ children }: { children: React.ReactNode }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <Web3Provider>
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
                <div className="flex flex-col min-h-screen">
                    <Header />
                    <main className="relative flex flex-col flex-1">{children}</main>
                    <Footer />
                </div>
                <Toaster />
                <ModalProvider />
            </ThemeProvider>
        </Web3Provider>
    );
}