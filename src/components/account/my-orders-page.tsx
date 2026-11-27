"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { INITIAL_BAG_ITEMS } from "@/app/bag/data/bagData";

type OrderStatus = "Confirmed" | "Delivered";
type OrderFilter = "All orders" | OrderStatus;

const orders = [
  {
    id: "AU-10428",
    placedOn: "25 October 2026",
    delivery: "28–30 October 2026",
    status: "Confirmed" as const,
    items: INITIAL_BAG_ITEMS,
  },
];

const accountLinks = [
  { label: "Overview", href: "/overview" },
  { label: "My orders", href: "/account/orders" },
  { label: "Addresses", href: "/account/addresses" },
  { label: "Details & preferences", href: "/account/preferences" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Sign out", href: "/sign-in" },
];

function OrderCard({ order }: { order: (typeof orders)[number] }) {
  const total = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const pieceCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article aria-labelledby={`order-${order.id}`} className="border border-[#E2DBD0] bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id={`order-${order.id}`} className="text-[15px] font-semibold tracking-[0.01em] text-[#1C1B19]">
            {order.id}
          </h2>
          <p className="mt-2 text-[10px] text-[#5C5852]">Placed {order.placedOn} · {pieceCount} {pieceCount === 1 ? "piece" : "pieces"}</p>
        </div>
        <span className="inline-flex items-center bg-[#EAEBE3] px-2.5 py-1 text-[10px] font-medium text-[#68715C]">
          {order.status}
        </span>
      </div>

      <div className="mt-4 divide-y divide-[#E2DBD0] border-y border-[#E2DBD0]">
        {order.items.map((item) => (
          <div key={item.id} className="flex gap-3 py-3 sm:gap-4">
            <Link href={item.href} aria-label={`View ${item.name}`} className="relative h-[84px] w-[84px] shrink-0 overflow-hidden bg-[#EAE4DC] sm:h-[92px] sm:w-[92px]">
              <Image src={item.imageSrc} alt={item.name} fill sizes="(max-width: 639px) 84px, 92px" className="object-cover transition-transform duration-300 hover:scale-105" />
            </Link>
            <div className="min-w-0 self-center text-[10px] leading-4 text-[#5C5852]">
              <Link href={item.href} className="text-[12px] font-semibold text-[#1C1B19] underline-offset-2 hover:underline">
                {item.name}
              </Link>
              <p>{item.variant}</p>
              <p>£{item.price.toFixed(2)}</p>
              <p>Quantity {item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-[11px]">
        <p className="font-semibold text-[#1C1B19]">Total £{total.toFixed(2)} · {pieceCount} {pieceCount === 1 ? "piece" : "pieces"}</p>
        <p className="text-[10px] text-[#5C5852]">Estimated delivery: {order.delivery}</p>
      </div>
      <Link href={`/account/orders/${order.id}`} className="mt-4 block w-full bg-[#4A543E] py-3 text-center text-[11px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">
        View order &amp; tracking →
      </Link>
    </article>
  );
}

export default function MyOrdersPage() {
  const [filter, setFilter] = useState<OrderFilter>("All orders");
  const [guestOrderMessage, setGuestOrderMessage] = useState("");

  const visibleOrders = useMemo(
    () => filter === "All orders" ? orders : orders.filter((order) => order.status === filter),
    [filter],
  );

  const handleGuestOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setGuestOrderMessage("If we find a matching order, we’ll send its details to your email.");
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] px-5 py-8 text-[#1C1B19] sm:px-8 sm:py-12 lg:px-14">
      <div className="mx-auto max-w-[1160px]">
        <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">
          <Link href="/" className="hover:underline">Home</Link> / <Link href="/overview" className="hover:underline">My account</Link> / My orders
        </nav>
        <h1 className="mt-4 font-serif text-[35px] font-normal tracking-[-0.02em] sm:text-[44px]">My orders</h1>

        <div className="mt-6 grid gap-8 lg:grid-cols-[152px_minmax(0,1fr)] lg:gap-10">
          <aside aria-label="Account details" className="h-fit bg-[#EAE7DD] p-4 text-[11px]">
            <h2 className="text-[12px] font-semibold">Alex Morgan</h2>
            <p className="mt-3 break-words text-[10px]">alex.morgan@example.com</p>
            <nav aria-label="Account navigation" className="mt-4 border-t border-[#D9D3C7] pt-3">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
                {accountLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} aria-current={link.label === "My orders" ? "page" : undefined} className={`hover:underline ${link.label === "My orders" ? "font-medium text-[#4A543E]" : "text-[#3E3B37]"}`}>
                      {link.label}{link.label === "My orders" ? " ↗" : ""}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="min-w-0">
            <p className="text-[12px] text-[#7D7870]">A record of the pieces you’ve chosen.</p>

            <section aria-labelledby="order-filter-heading" className="mt-5 border border-[#E2DBD0] bg-white p-3 sm:p-4">
              <label htmlFor="order-filter" id="order-filter-heading" className="block text-[10px] text-[#7D7870]">Show orders</label>
              <select id="order-filter" value={filter} onChange={(event) => setFilter(event.target.value as OrderFilter)} className="mt-1 w-full bg-transparent text-[12px] text-[#1C1B19] outline-none focus-visible:ring-2 focus-visible:ring-[#4A543E] sm:max-w-xs">
                <option>All orders</option>
                <option>Confirmed</option>
                <option>Delivered</option>
              </select>
            </section>

            <section aria-live="polite" aria-label="Your orders" className="mt-4 space-y-4">
              {visibleOrders.length > 0 ? visibleOrders.map((order) => <OrderCard key={order.id} order={order} />) : <div className="border border-[#E2DBD0] bg-white px-4 py-10 text-center text-[12px] text-[#7D7870]">No orders match this filter.</div>}
            </section>

            <p className="mt-4 bg-[#EAEBE3] px-4 py-3 text-[11px] leading-5 text-[#68715C]">You’re all up to date — {orders.length} order in your account.</p>

            <section aria-labelledby="guest-order-heading" className="mt-5">
              <h2 id="guest-order-heading" className="text-[12px] font-medium text-[#3E3B37]">Ordered as a guest with another email?</h2>
              <p className="mt-1 text-[11px] leading-5 text-[#7D7870]">Use your order number and email to find your order.</p>
              <form onSubmit={handleGuestOrder} className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                <label className="sr-only" htmlFor="guest-order-number">Order number</label>
                <input id="guest-order-number" required placeholder="Order number" className="border border-[#DDD7CE] bg-white px-3 py-3 text-[11px] outline-none placeholder:text-[#9A948A] focus:border-[#4A543E]" />
                <label className="sr-only" htmlFor="guest-order-email">Email address</label>
                <input id="guest-order-email" required type="email" placeholder="Email address" className="border border-[#DDD7CE] bg-white px-3 py-3 text-[11px] outline-none placeholder:text-[#9A948A] focus:border-[#4A543E]" />
                <button type="submit" className="border border-[#DDD7CE] bg-white px-5 py-3 text-[11px] font-medium transition-colors hover:border-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Find guest order</button>
              </form>
              {guestOrderMessage && <p role="status" className="mt-3 text-[11px] text-[#4A543E]">{guestOrderMessage}</p>}
            </section>
            <p className="mt-5 text-[10px] text-[#7D7870]">Need a receipt or help with an order? <Link href="/contact" className="underline underline-offset-2">Contact our client team →</Link></p>
          </div>
        </div>
      </div>
    </main>
  );
}
