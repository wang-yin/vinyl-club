"use client";

import Orders from "./orders/page";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminNavItem } from "@/app/types/Admin";

const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    to: "/admin",
    label: "Overview",
    icon: "⌁",
    end: true,
    eyebrow: "CONTROL ROOM / 01",
    title: "Store overview",
    description:
      "Live operations across orders, stock, and the Groovehaus member archive.",
  },
  {
    to: "/admin/orders",
    label: "Orders",
    icon: "□",
    eyebrow: "OPERATIONS / 02",
    title: "Order ledger",
    description:
      "Review payments, prepare dispatches, and follow every order to delivery.",
  },
  {
    to: "/admin/inventory",
    label: "Inventory",
    icon: "◇",
    eyebrow: "CATALOGUE / 03",
    title: "Inventory",
    description:
      "Manage the record archive and hardware room from one catalogue.",
  },
  {
    to: "/admin/customers",
    label: "Customers",
    icon: "○",
    eyebrow: "MEMBERS / 04",
    title: "Customers",
    description:
      "Understand your collectors while keeping member access and data in view.",
  },
  {
    to: "/admin/settings",
    label: "Store Settings",
    icon: "—",
    eyebrow: "SYSTEM / 05",
    title: "Store settings",
    description:
      "Global storefront identity, operational controls, and administrator access.",
  },
];

function isNavActive(pathname: string, item: AdminNavItem) {
  return item.end
    ? pathname === item.to
    : pathname === item.to || pathname.startsWith(`${item.to}/`);
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const activeNav =
    ADMIN_NAV_ITEMS.find((item) => isNavActive(pathname, item)) ??
    ADMIN_NAV_ITEMS[0];

  return (
    <div className="min-h-[calc(100vh-64px)] grid grid-cols-[248px_minmax(0,1fr)] bg-[#0a0908]">
      <aside className="sticky top-16 min-h-[calc(100vh-64px)] border-r border-noir pt-8 px-5 pb-5 flex flex-col bg-[#100e0d]">
        <div className="pt-0 pb-8 px-3 border-b border-noir">
          <span className="block font-semibold text-base font-fraunces tracking-[-0.02em]">
            GROOVEHAUS
          </span>
          <small className="block mt-[0.35rem] text-vibrant-amber text-[0.55rem] font-mono tracking-[0.16em]">
            ADMIN / ARCHIVE
          </small>
        </div>
        <nav className="pt-6">
          {ADMIN_NAV_ITEMS.map((item) => {
            const isActive = isNavActive(pathname, item);

            return (
              <Link
                key={item.to}
                href={item.to}
                className={`flex items-center gap-[0.85rem] py-[0.8rem] px-3 text-hurricane no-underline text-[0.78rem] font-sans border-l border-transparent ${isActive ? "text-milk bg-king-kong border-vibrant-amber" : ""}`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="pt-12 pb-24 px-[clamp(1.5rem,4vw,4rem)] min-w-0">
        <div>
          <header className="flex justify-between items-end gap-8 pb-8 mb-8 border-b border-noir">
            <div>
              <small className="text-vibrant-amber text-[0.58rem] font-mono tracking-[.18em]">
                {activeNav.eyebrow}
              </small>
              <h1 className="font-medium text-[clamp(2rem,4vw,3.5rem)] font-fraunces mt-2 tracking-[-0.035em]">
                {activeNav.title}
              </h1>
            </div>
            <p className="max-w-100 text-hurricane text-[0.78rem]/[1.6] font-sans text-right">
              {activeNav.description}
            </p>
          </header>
        </div>

        {children}
      </main>
    </div>
  );
}
