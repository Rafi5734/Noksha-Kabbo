"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";

const categories = [
  { name: "New arrivals", href: "/new-arrivals" },
  { name: "Shop all", href: "/shop" },
  { name: "Rings", href: "/category/rings" },
  { name: "Earrings", href: "/category/earrings" },
  { name: "Necklaces", href: "/category/necklaces" },
  { name: "Gifts", href: "/gifts" },
  { name: "Our story", href: "/our-story" },
  { name: "Journal", href: "/journal" },
];

export default function NavbarCategorySection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#ded8cf] bg-[#FAF8F5]/95 text-[#211e1b] shadow-[0_1px_0_rgba(33,30,27,0.02)] backdrop-blur-md">
      <p className="border-b border-[#e7e1d8] px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-[#766d63] sm:text-[11px] sm:tracking-[0.18em]">
        Complimentary UK delivery on orders £150+
      </p>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid h-[68px] grid-cols-[1fr_auto_1fr] items-center gap-3 sm:h-20">
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-controls="mobile-navigation"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-[#211e1b] transition-colors hover:bg-[#eee9e1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#535D40] lg:hidden"
            >
              {mobileMenuOpen ? <X size={21} strokeWidth={1.6} /> : <Menu size={21} strokeWidth={1.6} />}
            </button>
            <span className="ml-2 hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#766d63] lg:inline">
              Fine jewellery, every day
            </span>
          </div>

          <Link
            href="/"
            aria-label="Aurel home"
            className="font-serif text-[27px] font-normal uppercase tracking-[0.2em] text-[#211e1b] transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#535D40] sm:text-4xl sm:tracking-[0.25em]"
          >
            Aurel
          </Link>

          <div className="flex items-center justify-end gap-1 text-[11px] sm:gap-4 sm:text-xs">
            <Link href="/search" aria-label="Search jewellery" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-sm transition-colors hover:bg-[#eee9e1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#535D40] sm:min-w-0 sm:px-1">
              <Search size={16} strokeWidth={1.6} />
              <span className="hidden sm:inline">Search</span>
            </Link>
            <Link href="/sign-in" aria-label="Your account" className="hidden min-h-11 items-center gap-1.5 rounded-sm px-1 transition-colors hover:bg-[#eee9e1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#535D40] sm:inline-flex">
              <User size={16} strokeWidth={1.6} />
              <span className="hidden md:inline">Account</span>
            </Link>
            <Link href="/wishlist" aria-label="Wishlist, 4 saved items" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-sm transition-colors hover:bg-[#eee9e1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#535D40] sm:min-w-0 sm:px-1">
              <Heart size={16} strokeWidth={1.6} />
              <span aria-hidden="true">4</span>
            </Link>
            <Link href="/bag" aria-label="Shopping bag, 2 items" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-sm transition-colors hover:bg-[#eee9e1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#535D40] sm:min-w-0 sm:px-1">
              <ShoppingBag size={16} strokeWidth={1.6} />
              <span className="hidden md:inline">Bag</span>
              <span aria-hidden="true">2</span>
            </Link>
          </div>
        </div>
      </div>

      <nav aria-label="Primary navigation" className="hidden border-t border-[#e7e1d8] lg:block">
        <ul className="mx-auto flex max-w-7xl items-center justify-center gap-x-8 px-8 py-3 text-[13px] tracking-wide text-[#5e574f]">
          {categories.map((item) => {
            const current = false;
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={current ? "page" : undefined} className={`relative inline-flex py-2 transition-colors hover:text-[#211e1b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#535D40] ${current ? "text-[#211e1b] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#535D40]" : ""}`}>
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {mobileMenuOpen && (
        <>
          <button type="button" aria-label="Close navigation menu" onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 top-[102px] z-10 bg-[#211e1b]/20 lg:hidden" />
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="relative z-20 border-t border-[#e7e1d8] bg-[#FAF8F5] px-5 py-5 shadow-lg lg:hidden">
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#766d63]">Fine jewellery, every day</p>
            <ul className="grid gap-1 sm:grid-cols-2">
              {categories.map((item) => {
                const current = false;
                return (
                  <li key={item.href}>
                    <Link href={item.href} onClick={() => setMobileMenuOpen(false)} aria-current={current ? "page" : undefined} className={`block border-b border-[#e7e1d8] px-1 py-3 text-[14px] transition-colors hover:text-[#535D40] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#535D40] ${current ? "font-medium text-[#535D40]" : "text-[#211e1b]"}`}>
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/sign-in" onClick={() => setMobileMenuOpen(false)} className="mt-5 flex items-center gap-2 border-t border-[#e7e1d8] pt-5 text-[13px] text-[#5e574f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#535D40]">
              <User size={16} strokeWidth={1.6} />
              Account
            </Link>
          </nav>
        </>
      )}
    </header>
  );
}
