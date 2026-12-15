"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Create", href: "/create/color/flowers" },
  { label: "Gold Bouquet", href: "/create/gold/flowers" },
  { label: "Virtual Cake", href: "/virtual-cake" },
  { label: "Gift Ideas", href: "/gift-ideas-online" },
  { label: "Gallery", href: "/gallery" },
  { label: "Flowers", href: "/flowers" },
  { label: "About", href: "/about" },
];

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Create", href: "/create/color/flowers" },
  { label: "Gold Bouquet", href: "/create/gold/flowers" },
  { label: "Virtual Cake", href: "/virtual-cake" },
  { label: "Gift Ideas", href: "/gift-ideas-online" },
  { label: "Gallery", href: "/gallery" },
  { label: "Flower Meanings", href: "/flowers" },
  { label: "About", href: "/about" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Refunds", href: "/refund" },
];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isStudioRoute =
    pathname.startsWith("/create/color") ||
    pathname.startsWith("/create/gold") ||
    pathname.startsWith("/virtual-cake/create");

  if (isStudioRoute) {
    return (
      <div className="min-h-screen flex flex-col bg-[#edede9]">
        <header className="sticky top-0 z-30 border-b border-[#4a3629]/10 bg-[#e6e1d8]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 group min-w-0"
              aria-label="Digital Bouquet Home"
            >
              <Image
                src="/brand-logo.svg"
                alt="MyDigibouquet logo"
                width={38}
                height={38}
                className="h-8 w-8 shrink-0 object-contain transition-transform group-hover:scale-105 sm:h-9 sm:w-9"
                priority
              />
              <span className="font-script text-xl text-[#467444] whitespace-nowrap sm:text-2xl">
                MyDigibouquet
              </span>
            </Link>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <Link
                href="/gallery"
                className="inline-flex min-h-[36px] items-center rounded-full border border-[#4a3629]/20 bg-[#fffaf2] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3a2a1a] transition hover:border-[#467444] hover:text-[#467444] sm:px-3.5 sm:text-[11px]"
              >
                Gallery
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-[36px] items-center rounded-full border border-[#4a3629]/20 bg-[#fffaf2] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3a2a1a] transition hover:border-[#467444] hover:text-[#467444] sm:px-3.5 sm:text-[11px]"
              >
                Home
              </Link>
            </div>
          </div>
        </header>
        <main id="main-content" className="flex-1">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#edede9]">
      <header className="sticky top-0 z-40 border-b border-[#4a3629]/12 bg-[#d6d0c6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 group"
            aria-label="MyDigibouquet Home"
          >
            <Image
              src="/brand-logo.svg"
              alt="MyDigibouquet floral emblem"
              width={40}
              height={40}
              className="h-10 w-10 object-contain transition-transform group-hover:scale-105"
              priority
            />
            <span className="font-script text-2xl sm:text-[1.75rem] text-[#467444] leading-none whitespace-nowrap">
              MyDigibouquet
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.13em] transition ${
                    active
                      ? "bg-[#467444] text-white shadow-sm"
                      : "text-[#3a2a1a] hover:bg-[#fffaf2]/80 hover:text-[#467444]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/create"
              className="ml-2 whitespace-nowrap btn-pill btn-pill-compact btn-pill-primary shrink-0"
            >
              Start Bouquet
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#4a3629]/20 bg-[#fffaf2] text-[#3a2a1a] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-[#4a3629]/12 bg-[#fffaf2] px-4 py-4 shadow-lg lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                      active
                        ? "bg-[#467444] text-white"
                        : "text-[#3a2a1a] hover:bg-[#edede9]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/create"
                onClick={() => setMobileOpen(false)}
                className="mt-2 btn-pill btn-pill-roomy btn-pill-primary w-full"
              >
                Start Creating Free
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-[#4a3629]/12 bg-[#e5e1d8] py-12 text-[#3a2a1a]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <Image
                  src="/brand-logo.svg"
                  alt="MyDigibouquet"
                  width={34}
                  height={34}
                  className="h-8 w-8 object-contain"
                />
                <span className="font-script text-2xl text-[#467444]">
                  MyDigibouquet
                </span>
              </Link>
              <p className="mt-3 text-sm text-[#4a3629]/80">
                Mindful virtual flower bouquets, handwritten digital letters, and
                interactive birthday cakes at{" "}
                <span className="font-semibold text-[#467444]">mydigibouquet.com</span>
                —made for softer digital gestures that never wilt.
              </p>
              <p className="mt-3 text-xs text-[#4a3629]/80">
                Contact &amp; Queries:{" "}
                <a
                  href="mailto:okayys07@gmail.com"
                  className="font-semibold text-[#467444] underline underline-offset-2"
                >
                  okayys07@gmail.com
                </a>
              </p>
              <p className="mt-2 text-xs text-[#4a3629]/65">
                Copyright &copy; {new Date().getFullYear()} MyDigibouquet
                (mydigibouquet.com). All rights reserved.
              </p>
            </div>

            <nav aria-label="Footer Navigation" className="grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-[0.16em] text-[#4a3629]/80 transition hover:text-[#467444]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
