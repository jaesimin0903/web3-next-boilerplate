"use client";

import { Web3Provider } from "./Web3Provider";
import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";
import { ModalProvider } from "@/components/modal/ModalProvider";

export default function Provider({ children }: { children: React.ReactNode }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <Web3Provider>
            <div className="flex flex-col min-h-screen">
                <Header />
                <main className="relative flex flex-col flex-1">{children}</main>
                <Footer />
            </div>
            <Toaster />
            <ModalProvider />
        </Web3Provider>
    );
}