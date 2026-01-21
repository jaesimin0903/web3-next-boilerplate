import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-border/40 bg-background">
            <div className="container flex flex-col items-center justify-between gap-4 py-6 px-4 md:h-16 md:flex-row md:py-0 md:px-8">
                <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Web3 App. All rights reserved.
                </p>

                <nav className="flex items-center space-x-6 text-sm">
                    <Link
                        href="/privacy"
                        className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                        Privacy
                    </Link>
                    <Link
                        href="/terms"
                        className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                        Terms
                    </Link>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                        GitHub
                    </a>
                </nav>
            </div>
        </footer>
    );
}
