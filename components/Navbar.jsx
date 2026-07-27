"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton, UserButton, useUser } from "@clerk/nextjs";
import { Building2, ChevronDown, Heart, Menu, MessageCircle, UserRound, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Listings" },
  { href: "/dashboard", label: "Dashboard" }
];

export default function Navbar() {
  const pathname = usePathname();
  const { isSignedIn } = useUser();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  const isActive = (href) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/95 backdrop-blur">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-bronze">
            <Building2 size={21} />
          </span>
          <span className="text-lg font-semibold tracking-tight">Hearthlane</span>
        </Link>

        <nav className="hidden items-center rounded-full border border-ink/10 bg-porcelain p-1 shadow-soft md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                isActive(item.href) ? "bg-ink text-porcelain" : "text-stone hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/signup" className="rounded-full px-4 py-2 text-sm font-semibold text-ink hover:bg-mist">
            List your home
          </Link>
          {isSignedIn ? (
            <UserButton afterSignOutUrl="/" />
          ) : (
            <div className="relative">
              <button
                onClick={() => setOpen((value) => !value)}
                className="focus-ring flex h-11 items-center gap-2 rounded-full border border-ink/10 bg-porcelain px-3 shadow-soft"
              >
                <UserRound size={18} />
                <ChevronDown size={16} />
              </button>
              {open && (
                <div className="absolute right-0 mt-3 w-64 rounded-3xl border border-ink/10 bg-porcelain p-3 shadow-luxe">
                  <Link href="/login" className="block rounded-2xl px-4 py-3 text-sm font-semibold hover:bg-mist">
                    Log in
                  </Link>
                  <Link href="/signup" className="block rounded-2xl px-4 py-3 text-sm font-semibold hover:bg-mist">
                    Create account
                  </Link>
                  <div className="my-2 border-t border-ink/10" />
                  <Link href="/dashboard" className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm hover:bg-mist">
                    <MessageCircle size={17} /> Messages
                  </Link>
                  <Link href="/listings" className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm hover:bg-mist">
                    <Heart size={17} /> Saved homes
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={() => setMenu((value) => !value)}
          className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-porcelain md:hidden"
          aria-label="Open navigation"
        >
          {menu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menu && (
        <div className="border-t border-ink/10 bg-cream px-4 pb-5 md:hidden">
          <div className="grid gap-2 pt-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenu(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
                  isActive(item.href) ? "bg-ink text-porcelain" : "bg-porcelain text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/login" className="rounded-2xl bg-porcelain px-4 py-3 text-sm font-semibold">
              Log in
            </Link>
            {isSignedIn && (
              <SignOutButton>
                <button className="rounded-2xl bg-porcelain px-4 py-3 text-left text-sm font-semibold">
                  Log out
                </button>
              </SignOutButton>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
