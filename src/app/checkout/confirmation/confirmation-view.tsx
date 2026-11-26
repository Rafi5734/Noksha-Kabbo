"use client";

import Image from "next/image";
import Link from "next/link";
import { INITIAL_BAG_ITEMS } from "@/app/bag/data/bagData";

interface ConfirmationOrder {
  id: string;
  placedOn: string;
  customerName: string;
  email: string;
  deliveryDate: string;
  address: string[];
  deliveryMethod: string;
  paymentLabel: string;
  subtotal: number;
  deliveryCost: number;
  giftNote: string;
}

const order: ConfirmationOrder = {
  id: "AU-10428",
  placedOn: "25 October 2026",
  customerName: "Alex Morgan",
  email: "alex.morgan@example.com",
  deliveryDate: "28–30 October 2026",
  address: ["Alex Morgan", "Flat 2, 24 Willow Lane", "London N1 8QH, United Kingdom"],
  deliveryMethod: "Standard delivery · Free",
  paymentLabel: "Visa ending 4242 · Paid £420.00",
  subtotal: 420,
  deliveryCost: 0,
  giftNote: "A little gold for your everyday. With love, Alex.",
};

export default function ConfirmationView() {
  const total = order.subtotal + order.deliveryCost;

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1C1B19]">
      <nav aria-label="Checkout progress" className="border-b border-[#D9DDD0] bg-[#EAEBE3]">
        <ol className="mx-auto flex max-w-[1160px] items-center gap-3 overflow-x-auto px-5 py-4 text-[10px] font-medium tracking-[0.02em] text-[#66705A] sm:gap-5 sm:px-8 sm:text-[11px]">
          <li className="whitespace-nowrap">01&nbsp; Contact &amp; delivery</li>
          <li aria-hidden="true">→</li>
          <li className="whitespace-nowrap">02&nbsp; Payment</li>
          <li aria-hidden="true">→</li>
          <li className="whitespace-nowrap text-[#3E4933]">03&nbsp; Confirmation</li>
        </ol>
      </nav>

      <div className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8 sm:py-12 lg:px-0 lg:py-14">
        <header>
          <p className="text-[10px] font-medium uppercase tracking-[0.04em] text-[#7D8870]">✓ Order placed · {order.placedOn}</p>
          <p className="mt-5 text-[10px] text-[#7D7870]">Order {order.id}</p>
          <h1 className="mt-3 font-serif text-[34px] font-normal leading-tight tracking-[-0.02em] sm:text-[42px]">Something lovely is on its way.</h1>
          <p className="mt-2 text-[12px] text-[#7D7870]">Thank you, Alex. Your order is confirmed.</p>
        </header>

        <p role="status" className="mt-5 bg-[#EAEBE3] px-4 py-3 text-[11px] leading-5 text-[#68715C]">A confirmation and receipt have been sent to {order.email}.</p>

        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_258px] xl:grid-cols-[minmax(0,1fr)_310px]">
          <div>
            <section aria-labelledby="order-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5">
              <h2 id="order-heading" className="text-[14px] font-semibold">Order {order.id}</h2>
              <p className="mt-4 text-[12px] text-[#3E3B37]">Estimated delivery · {order.deliveryDate}</p>
              <address className="mt-4 not-italic text-[11px] leading-5 text-[#3E3B37]">{order.address.map((line) => <span key={line} className="block">{line}</span>)}</address>
              <p className="mt-4 text-[10px] leading-5 text-[#5C5852]">{order.deliveryMethod}<br />Payment: {order.paymentLabel}</p>
              <button type="button" className="mt-4 w-full bg-[#4A543E] py-3 text-[11px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431]">Track your order</button>
            </section>

            <section aria-labelledby="items-heading" className="mt-2">
              <h2 id="items-heading" className="sr-only">Purchased items</h2>
              {INITIAL_BAG_ITEMS.map((item) => <article key={item.id} className="flex gap-3 border-b border-[#E2DBD0] py-3"><div className="relative h-[78px] w-[78px] shrink-0 overflow-hidden bg-[#EAE4DC] sm:h-[84px] sm:w-[84px]"><Image src={item.imageSrc} alt={item.name} fill sizes="84px" className="object-cover" /></div><div className="text-[10px] leading-4 text-[#5C5852]"><h3 className="text-[11px] font-semibold text-[#1C1B19]">{item.name}</h3><p>{item.variant}</p><p>£{item.price.toFixed(2)}</p><p>Quantity {item.quantity}</p></div></article>)}
            </section>
            <p className="mt-4 text-[10px] leading-5 text-[#5C5852]">Your complimentary gift note: “{order.giftNote}”</p>
            <p className="mt-5 text-[10px] leading-5 text-[#5C5852]">We’ll email you when your parcel leaves our atelier. You can request a return within 30 days of delivery.</p>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
            <section aria-labelledby="summary-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5">
              <h2 id="summary-heading" className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#7D7870]">Order summary · {INITIAL_BAG_ITEMS.length} items</h2>
              <dl className="mt-5 space-y-3 border-b border-[#E2DBD0] pb-4 text-[11px] text-[#5C5852]"><div className="flex justify-between"><dt>Subtotal</dt><dd>£{order.subtotal.toFixed(2)}</dd></div><div className="flex justify-between"><dt>Standard delivery</dt><dd>Free</dd></div></dl>
              <p className="mt-3 text-[10px] text-[#7D7870]">VAT included · No additional duties in the UK</p>
              <div className="mt-5 flex items-baseline justify-between border-t border-[#E2DBD0] pt-4"><span className="text-[16px] font-medium">Total</span><span className="font-serif text-[21px]">£{total.toFixed(2)}</span></div>
              <p className="mt-4 text-[10px] text-[#7D7870]">Secure checkout · 30-day returns on unworn pieces</p>
            </section>
            <section aria-labelledby="account-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5"><h2 id="account-heading" className="text-[13px] font-semibold">Keep your pieces close.</h2><p className="mt-3 text-[11px] leading-5 text-[#5C5852]">Create an account with the same email to keep track of this order, save favourites and make next time simpler.</p><button type="button" className="mt-4 w-full border border-[#DDD7CE] bg-[#FAF8F5] py-3 text-[11px] font-medium text-[#1C1B19] transition-colors hover:border-[#1C1B19]">Create your Aurel account</button></section>
            <div className="flex gap-2 text-[10px] text-[#68715C]"><button type="button" className="underline underline-offset-2">Download receipt ↓</button><span>·</span><Link href="/contact" className="underline underline-offset-2">Contact us</Link></div>
          </aside>
        </div>
      </div>
    </main>
  );
}
