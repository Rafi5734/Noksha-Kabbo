"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  BarChart3,
  Bell,
  Box,
  ChevronRight,
  ClipboardList,
  Gem,
  LayoutDashboard,
  Menu,
  PackageSearch,
  Settings,
  Store,
  Users,
  X,
} from "lucide-react";
import { MOCK_PRODUCTS } from "@/app/shop/data/mockProducts";

const navigation = [
  { label: "Overview", icon: LayoutDashboard, href: "/admin" },
  { label: "Products & variants", icon: Gem, href: "/admin/products" },
  { label: "Inventory & purchasing", icon: Box, href: "/admin/inventory" },
  { label: "Orders & returns", icon: ClipboardList, href: "/admin/orders" },
  { label: "Customers & service", icon: Users, href: "/admin/customers" },
  { label: "Storefront & marketing", icon: Store, href: "/admin/marketing" },
  { label: "Finance & reports", icon: BarChart3, href: "/admin/finance" },
  { label: "Settings & team", icon: Settings, href: "/admin/settings" },
];

const popularProducts = [
  [
    "Sol Signet Ring",
    "14k yellow gold · 33 units",
    "£5,940",
    MOCK_PRODUCTS[0].imageSrc,
  ],
  [
    "Lune Hoop Earrings",
    "14k yellow gold · 24 units",
    "£5,760",
    MOCK_PRODUCTS[1].imageSrc,
  ],
  [
    "Tide Pearl Necklace",
    "Gold vermeil · 20 units",
    "£3,300",
    MOCK_PRODUCTS[4].imageSrc,
  ],
  [
    "Arc Cuff",
    "Sterling silver · 17 units",
    "£2,125",
    MOCK_PRODUCTS[5].imageSrc,
  ],
  [
    "Wave Band",
    "Sterling silver · 9 units",
    "£1,395",
    MOCK_PRODUCTS[7]?.imageSrc ?? MOCK_PRODUCTS[5].imageSrc,
  ],
];

export function Sidebar({
  open,
  onClose,
  activeLabel = "Overview",
}: {
  open: boolean;
  onClose: () => void;
  activeLabel?: string;
}) {
  return (
    <>
      <button
        aria-label="Close admin navigation"
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-[#1e2517]/30 transition-opacity lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[252px] flex-col border-r border-[#dedbcf] bg-[#f1f0e8] px-4 py-6 transition-transform duration-200 lg:sticky lg:top-0 lg:z-10 lg:h-screen lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-start justify-between px-3">
          <div>
            <Link
              href="/"
              className="font-serif text-[26px] uppercase tracking-[0.2em] text-[#2b3024]"
            >
              Aurel
            </Link>
            <p className="mt-1 text-[8px] font-medium uppercase tracking-[0.24em] text-[#68715c]">
              The atelier · admin
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close navigation"
            className="mt-1 rounded p-2 text-[#68715c] lg:hidden"
          >
            <X size={17} />
          </button>
        </div>
        <nav aria-label="Admin navigation" className="mt-10 flex-1">
          <ul className="space-y-1">
            {navigation.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  onClick={onClose}
                  className={`flex w-full items-center gap-3 rounded px-3 py-3 text-left text-[11px] transition-colors ${label === activeLabel ? "bg-[#e6e9da] font-medium text-[#455039]" : "text-[#6c7066] hover:bg-[#e8e8df] hover:text-[#35402d]"}`}
                >
                  <Icon size={15} strokeWidth={1.5} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-[#dcd9cc] px-3 pt-7 text-[10px] text-[#73776c]">
          <Link
            href="/"
            className="flex items-center gap-2 hover:text-[#455039]"
          >
            View storefront <ChevronRight size={12} />
          </Link>
          <p className="mt-5 leading-5">Fine jewellery, every day.</p>
          <div className="mt-9">
            <p className="font-medium text-[#454a40]">Eleanor Wren</p>
            <p className="mt-1">Owner · 2FA enabled</p>
          </div>
        </div>
      </aside>
    </>
  );
}

function Metric({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <article className="rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
      <p className="text-[10px] text-[#777b71]">{label}</p>
      <p className="mt-3 font-serif text-[27px] leading-none text-[#30352c] sm:text-[30px]">
        {value}
      </p>
      <p className="mt-3 text-[9px] text-[#68715c]">{detail}</p>
    </article>
  );
}

export default function AdminPanel() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#30352c] lg:flex">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[60px] items-center justify-between border-b border-[#e3e1d9] bg-[#f8f7f2]/95 px-4 backdrop-blur sm:px-8 lg:px-10">
          <div className="flex items-center gap-3 text-[10px] text-[#777b71]">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open admin navigation"
              className="rounded p-2 hover:bg-[#ecece5] lg:hidden"
            >
              <Menu size={18} />
            </button>
            <span>Atelier workspace</span>
            <span>/</span>
            <span className="text-[#4d5445]">Overview</span>
          </div>
          <div className="flex items-center gap-4 text-[#68715c]">
            <Bell size={16} strokeWidth={1.5} />
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e7eadc] text-[9px] font-medium">
              EW
            </span>
          </div>
        </header>
        <main className="mx-auto max-w-[1320px] px-4 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#7b806f]">
                Atelier operations
              </p>
              <h1 className="mt-3 font-serif text-[34px] leading-none tracking-[-0.02em] sm:text-[40px]">
                Business overview
              </h1>
              <p className="mt-3 text-[11px] text-[#777b71]">
                A considered view of the business. Here’s what needs your
                attention today.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#ecebe3] px-3 py-1.5 text-[9px] text-[#777b71]">
                Sample data
              </span>
              <button className="rounded bg-[#536044] px-4 py-3 text-[10px] font-medium text-white hover:bg-[#414d35]">
                Export overview
              </button>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-2 text-[10px]">
            <button className="rounded border border-[#d9d7cf] bg-white px-3 py-2.5">
              1–31 Oct 2026⌄
            </button>
            <button className="rounded border border-[#d9d7cf] bg-white px-3 py-2.5">
              Compare: September⌄
            </button>
            <span className="rounded-full bg-[#ecebe3] px-3 py-2.5 text-[#6f7568]">
              All channels
            </span>
          </div>
          <section className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Metric
              label="Revenue · incl. VAT"
              value="£18,600"
              detail="+12.0% vs September"
            />
            <Metric
              label="Orders"
              value="100"
              detail="+8 orders vs September"
            />
            <Metric
              label="Average order value"
              value="£186"
              detail="Revenue ÷ orders"
            />
            <Metric
              label="Gross margin"
              value="58.0%"
              detail="After returns · excl. VAT"
            />
          </section>
          <section className="mt-3 grid gap-3 xl:grid-cols-[1.08fr_1fr]">
            <div className="rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-serif text-[23px]">A month in motion</h2>
                  <p className="mt-2 text-[9px] text-[#85887f]">
                    Revenue by week · October 2026
                  </p>
                </div>
                <button className="text-[9px] text-[#526044]">
                  View report ↗
                </button>
              </div>
              <div className="mt-8 flex h-[165px] items-end gap-4 border-b border-[#dddcd4] px-2 sm:gap-7">
                <div className="h-[42%] flex-1 bg-[#536044] text-center text-[9px] text-[#68715c]">
                  £3.6k
                </div>
                <div className="h-[50%] flex-1 bg-[#536044] text-center text-[9px] text-[#68715c]">
                  £4.2k
                </div>
                <div className="h-[58%] flex-1 bg-[#536044] text-center text-[9px] text-[#68715c]">
                  £4.8k
                </div>
                <div className="h-[72%] flex-1 bg-[#536044] text-center text-[9px] text-[#68715c]">
                  £6.0k
                </div>
              </div>
              <div className="mt-2 flex justify-between px-2 text-[9px] text-[#85887f]">
                <span>1–7 Oct</span>
                <span>8–14 Oct</span>
                <span>15–21 Oct</span>
                <span>22–31 Oct</span>
              </div>
              <p className="mt-3 text-[9px] text-[#85887f]">
                ● Revenue £18,600　·　1–31 October 2026
              </p>
            </div>
            <div className="rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
              <div className="flex justify-between">
                <div>
                  <h2 className="font-serif text-[23px]">
                    Today in the atelier
                  </h2>
                  <p className="mt-2 text-[9px] text-[#85887f]">
                    Fulfilment queue · 31 October
                  </p>
                </div>
                <button className="text-[9px] text-[#526044]">
                  All tasks →
                </button>
              </div>
              <div className="mt-5 divide-y divide-[#e5e3dd]">
                <Task
                  count="12"
                  title="Ready to pack"
                  detail="Paid orders · dispatch by 16:00"
                  action="Open packing queue"
                />
                <Task
                  count="3"
                  title="Awaiting stock"
                  detail="Sol sizes L & O · check PO-208"
                  action="Review allocation"
                />
                <Task
                  count="2"
                  title="Return inspections"
                  detail="Within 30-day window"
                  action="Open returns"
                />
              </div>
            </div>
          </section>
          <section className="mt-3 grid gap-3 lg:grid-cols-[1fr_1fr]">
            <div className="rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
              <div className="flex justify-between">
                <div>
                  <h2 className="font-serif text-[23px]">
                    The pieces they return to
                  </h2>
                  <p className="mt-2 text-[9px] text-[#85887f]">
                    Bestsellers · product revenue, before refunds
                  </p>
                </div>
                <PackageSearch size={16} className="text-[#68715c]" />
              </div>
              <div className="mt-3 divide-y divide-[#e7e5df]">
                {popularProducts.map(([name, detail, price, image]) => (
                  <div key={name} className="flex items-center gap-3 py-2.5">
                    <Image
                      src={image}
                      alt=""
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded object-cover"
                    />
                    <div className="min-w-0 flex-1 text-[9px]">
                      <p className="truncate font-medium text-[#363b32]">
                        {name}
                      </p>
                      <p className="mt-1 text-[#85887f]">{detail}</p>
                    </div>
                    <span className="text-[10px] text-[#526044]">{price}</span>
                  </div>
                ))}
              </div>
            </div>
            <RecentOrders />
          </section>
          <section className="mt-3 rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-[23px]">Replenishment watch</h2>
                <p className="mt-2 text-[9px] text-[#85887f]">
                  Available stock below a 3-unit threshold · London atelier
                </p>
              </div>
              <button className="text-[9px] text-[#526044]">
                Manage stock →
              </button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-[10px]">
                <thead className="bg-[#f8f7f2] text-[9px] text-[#73776c]">
                  <tr>
                    <th className="px-2 py-3 font-medium">Variant</th>
                    <th className="px-2 py-3 font-medium">SKU</th>
                    <th className="px-2 py-3 font-medium">Available</th>
                    <th className="px-2 py-3 font-medium">Incoming</th>
                    <th className="px-2 py-3 font-medium">Next step</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [
                      "Sol · yellow gold / L",
                      "AU-SOL-01-YG-L",
                      "1 unit",
                      "6 · 4 Nov",
                      "Review PO-208",
                    ],
                    [
                      "Sol · yellow gold / O",
                      "AU-SOL-01-YG-O",
                      "1 unit",
                      "4 · 4 Nov",
                      "Review PO-208",
                    ],
                    [
                      "Arc · silver / one size",
                      "AU-ARC-01-SS-OS",
                      "2 units",
                      "8 · 7 Nov",
                      "Confirm PO-209",
                    ],
                  ].map((row) => (
                    <tr
                      key={row[1]}
                      className="border-b border-[#e5e3dd] last:border-0"
                    >
                      {row.map((cell) => (
                        <td
                          key={cell}
                          className="px-2 py-3.5 text-[#73776c] first:font-medium first:text-[#363b32]"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 rounded bg-[#e8ebde] px-3 py-3 text-[9px] text-[#566049]">
              <strong>A quiet reminder</strong>
              <br />
              <span className="text-[#707661]">
                White gold is unavailable and excluded from replenishment
                alerts. Incoming units are not available to sell until received.
              </span>
            </div>
          </section>
          <footer className="mt-5 border-t border-[#e5e3dd] pt-4 text-[9px] text-[#85887f]">
            Illustrative operations only · GBP £ · Europe/London · 31 Oct 2026
          </footer>
        </main>
      </div>
    </div>
  );
}

function Task({
  count,
  title,
  detail,
  action,
}: {
  count: string;
  title: string;
  detail: string;
  action: string;
}) {
  return (
    <div className="flex gap-4 py-3 first:pt-0 last:pb-0">
      <span className="font-serif text-[25px] text-[#68715c]">{count}</span>
      <div className="flex-1">
        <p className="text-[10px] font-medium">{title}</p>
        <p className="mt-1 text-[9px] text-[#85887f]">{detail}</p>
        <button className="mt-3 rounded border border-[#dedcd4] px-3 py-2 text-[9px] hover:border-[#68715c]">
          {action}
        </button>
      </div>
    </div>
  );
}
function RecentOrders() {
  return (
    <div className="rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
      <div className="flex justify-between">
        <div>
          <h2 className="font-serif text-[23px]">Recent orders</h2>
          <p className="mt-2 text-[9px] text-[#85887f]">
            Latest checkouts · payment and fulfilment kept separate
          </p>
        </div>
        <button className="text-[9px] text-[#526044]">All orders →</button>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[440px] text-left text-[9px]">
          <thead className="bg-[#f8f7f2] text-[#73776c]">
            <tr>
              <th className="px-2 py-3 font-medium">Order / customer</th>
              <th className="px-2 py-3 font-medium">Total</th>
              <th className="px-2 py-3 font-medium">Payment</th>
              <th className="px-2 py-3 font-medium">Fulfilment</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["AU-1048 · Maya Ellis", "£345", "Paid", "Unfulfilled"],
              ["AU-1047 · Oliver Reed", "£240", "Paid", "Packed"],
              ["AU-1046 · Amara Cole", "£130", "Paid", "Dispatched"],
              ["AU-1045 · Isla Hart", "£155", "Pending", "On hold"],
            ].map((row) => (
              <tr
                key={row[0]}
                className="border-b border-[#e5e3dd] last:border-0"
              >
                {row.map((cell) => (
                  <td
                    key={cell}
                    className="px-2 py-3 text-[#73776c] first:max-w-[120px] first:font-medium first:text-[#363b32]"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="mt-4 rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
        Review order AU-1048
      </button>
    </div>
  );
}
