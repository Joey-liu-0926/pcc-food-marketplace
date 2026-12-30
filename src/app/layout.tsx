import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hukilau Marketplace | Pickup Demo",
  description: "A practice site for browsing the menu and ordering food for pickup.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col bg-sand text-ink">
        <header className="bg-clay text-shell">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-10">
            <Link href="/" className="w-36 sm:w-48">
              <Image
                src="/hukilau-marketplace.png"
                alt="Hukilau Marketplace"
                width={400}
                height={200}
                className="h-auto w-full"
                unoptimized
              />
            </Link>
            <span className="shrink-0 rounded-full border px-3 py-1 text-sm font-bold">
              Pickup demo
            </span>
          </div>
        </header>
        {children}
        <footer className="bg-clay text-shell">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-lg font-bold sm:px-10">
            <span className="font-serif text-xl">Hukilau Marketplace</span>
            <a className="underline underline-offset-4" href="https://hukilaumarketplace.com/">
              Visit the official site ↗
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
