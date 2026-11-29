"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Leaf,
  Glasses,
  Calculator,
  Sun,
  BookOpen,
  Users,
  ShieldCheck,
  Menu,
  X,
  Sprout,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/sensoriale", label: "Sensoriale", icon: Leaf },
  { href: "/academy", label: "Academy & AR", icon: Glasses },
  { href: "/contabilita", label: "Contabilità", icon: Calculator },
  { href: "/agropia", label: "Agropia", icon: Sun },
  { href: "/ricerca", label: "Ricerca", icon: BookOpen },
  { href: "/rete", label: "Rete", icon: Users },
  { href: "/docenti", label: "Docenti", icon: ShieldCheck },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#ded9cc] bg-[#fbfaf6]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-offset-4"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2d5a47] text-white">
            <Sprout className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-semibold text-[#1f2d26]">
              Agri-Hub Inclusione
            </span>
            <span className="block text-xs text-[#4d5e55]">
              Taviano · Scuola, Natura & Autonomie
            </span>
          </div>
        </Link>

        {/* Navigazione Desktop — 6 voci prevedibili */}
        <nav aria-label="Navigazione principale" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#2d5a47] text-white"
                    : "text-[#2d3d35] hover:bg-[#efece2]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Pulsante Menu Mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Chiudi menu di navigazione" : "Apri menu di navigazione"}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9cc] bg-white px-3 py-2 text-sm font-semibold text-[#1f2d26] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span>Menu</span>
        </button>
      </div>

      {/* Menu Mobile Espanso */}
      {open && (
        <nav
          aria-label="Navigazione mobile"
          className="border-t border-[#ded9cc] bg-[#fbfaf6] px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-3 text-sm font-semibold ${
                    active
                      ? "border-[#2d5a47] bg-[#2d5a47] text-white"
                      : "border-[#ded9cc] bg-white text-[#1f2d26]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
