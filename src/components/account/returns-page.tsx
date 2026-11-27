"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { INITIAL_BAG_ITEMS } from "@/app/bag/data/bagData";

const accountLinks = [
  { label: "Overview", href: "/overview" },
  { label: "My orders", href: "/account/orders" },
  { label: "Addresses", href: "/account/addresses" },
  { label: "Details & preferences", href: "/account/preferences" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Sign out", href: "/sign-in" },
];

export default function ReturnsPage() {
  const [selectedItems, setSelectedItems] = useState<string[]>([INITIAL_BAG_ITEMS[0].id]);
  const [resolution, setResolution] = useState("refund");
  const [submitted, setSubmitted] = useState(false);

  const selectedProducts = useMemo(
    () => INITIAL_BAG_ITEMS.filter((item) => selectedItems.includes(item.id)),
    [selectedItems],
  );
  const refundTotal = selectedProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const toggleItem = (id: string) => {
    setSelectedItems((current) => current.includes(id) ? current.filter((itemId) => itemId !== id) : [...current, id]);
    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] px-5 py-8 text-[#1C1B19] sm:px-8 sm:py-12 lg:px-14">
      <div className="mx-auto max-w-[1160px]">
        <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">
          <Link href="/" className="hover:underline">Home</Link> / <Link href="/overview" className="hover:underline">My account</Link> / Return or exchange
        </nav>
        <h1 className="mt-4 font-serif text-[35px] font-normal tracking-[-0.02em] sm:text-[44px]">Return or exchange</h1>

        <div className="mt-6 grid gap-8 lg:grid-cols-[152px_minmax(0,1fr)] lg:gap-10">
          <aside aria-label="Account details" className="h-fit bg-[#EAE7DD] p-4 text-[11px]">
            <h2 className="text-[12px] font-semibold">Alex Morgan</h2>
            <p className="mt-3 break-words text-[10px]">alex.morgan@example.com</p>
            <nav aria-label="Account navigation" className="mt-4 border-t border-[#D9D3C7] pt-3">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
                {accountLinks.map((link) => <li key={link.href}><Link href={link.href} className="text-[#3E3B37] hover:underline">{link.label}</Link></li>)}
                <li><Link href="/account/returns" aria-current="page" className="font-medium text-[#4A543E] hover:underline">Returns ↗</Link></li>
              </ul>
            </nav>
          </aside>

          <div className="min-w-0">
            <header>
              <h2 className="font-serif text-[31px] font-normal tracking-[-0.02em] sm:text-[37px]">Let’s find the right fit.</h2>
              <p className="mt-3 text-[10px] text-[#5C5852]">Order AU-10428 · Delivered 29 October 2026</p>
            </header>
            <p role="status" className="mt-5 bg-[#EAEBE3] px-4 py-3 text-[10px] leading-5 text-[#68715C]">Return request · 2 November 2026. These unworn pieces are eligible until 28 November. Keep original packaging and any hygiene seals intact.</p>

            <form onSubmit={handleSubmit} className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_172px] xl:grid-cols-[minmax(0,1fr)_190px]">
              <div className="min-w-0">
                <section aria-labelledby="choose-items-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5">
                  <h3 id="choose-items-heading" className="text-[12px] font-semibold">01 · Choose your pieces</h3>
                  <div className="mt-4 divide-y divide-[#E2DBD0]">
                    {INITIAL_BAG_ITEMS.map((item) => {
                      const checked = selectedItems.includes(item.id);
                      return <div key={item.id} className="py-3 first:pt-0 last:pb-0"><label className="flex cursor-pointer items-start gap-2 text-[10px] text-[#68715C]"><input type="checkbox" checked={checked} onChange={() => toggleItem(item.id)} className="mt-0.5 accent-[#4A543E]" /><span>{item.name} · £{item.price.toFixed(2)}</span></label><div className="mt-3 flex gap-3 pl-5"><div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden bg-[#EAE4DC] sm:h-[84px] sm:w-[84px]"><Image src={item.imageSrc} alt={item.name} fill sizes="84px" className="object-cover" /></div><div className="text-[10px] leading-4 text-[#5C5852]"><h4 className="text-[11px] font-semibold text-[#1C1B19]">{item.name}</h4><p>{item.variant}</p><p>£{item.price.toFixed(2)}</p><p>Quantity {item.quantity}</p></div></div></div>;
                    })}
                  </div>
                  <p className="mt-4 border-t border-[#E2DBD0] pt-3 text-[9px] text-[#5C5852]">Earrings must be unworn with the hygiene seal intact.</p>
                </section>

                <section aria-labelledby="reason-heading" className="mt-4 border border-[#E2DBD0] bg-white p-4 sm:p-5">
                  <h3 id="reason-heading" className="text-[12px] font-semibold">02 · Tell us a little more</h3>
                  <label className="mt-4 block"><span className="text-[10px] text-[#7D7870]">Reason for return *</span><select required name="reason" defaultValue="The size isn’t quite right" className="mt-1 w-full border border-[#E2DBD0] bg-white px-3 py-3 text-[11px] outline-none focus:border-[#4A543E]"><option>The size isn’t quite right</option><option>It looks different than expected</option><option>I changed my mind</option><option>There is a fault with the piece</option></select></label>
                  <label className="mt-3 block"><span className="text-[10px] text-[#7D7870]">Additional details (optional)</span><textarea name="details" rows={3} placeholder="I’d prefer a looser fit." className="mt-1 w-full resize-y border border-[#E2DBD0] bg-white px-3 py-3 text-[11px] outline-none placeholder:text-[#9A948A] focus:border-[#4A543E]" /></label>
                  <fieldset className="mt-5"><legend className="text-[12px] font-semibold">03 · Your preferred resolution</legend><div className="mt-4 space-y-4"><label className="flex items-start gap-2 text-[10px] text-[#68715C]"><input type="radio" name="resolution" value="refund" checked={resolution === "refund"} onChange={() => setResolution("refund")} className="mt-0.5 accent-[#4A543E]" />Refund to original payment method</label><label className="flex items-start gap-2 text-[10px] text-[#68715C]"><input type="radio" name="resolution" value="exchange" checked={resolution === "exchange"} onChange={() => setResolution("exchange")} className="mt-0.5 accent-[#4A543E]" />Exchange for another size</label></div><p className="mt-4 text-[9px] leading-4 text-[#5C5852]">For an exchange, choose your new size. Availability is confirmed when we receive your return.</p></fieldset>
                </section>
              </div>

              <aside aria-labelledby="return-summary-heading" className="h-fit border border-[#E2DBD0] bg-white p-4 sm:p-5 lg:sticky lg:top-6">
                <h3 id="return-summary-heading" className="text-[10px] font-semibold">Return summary</h3>
                <p className="mt-4 text-[10px] leading-5 text-[#3E3B37]">{selectedProducts.length} {selectedProducts.length === 1 ? "item" : "items"} · {selectedProducts.map((item) => item.name).join(", ")}</p>
                <p className="mt-1 text-[10px] text-[#5C5852]">Refund: £{refundTotal.toFixed(2)}<br />Return label: Complimentary</p>
                <div className="my-4 border-t border-[#E2DBD0] pt-4"><p className="text-[11px] font-semibold">Estimated refund £{refundTotal.toFixed(2)}</p><p className="mt-3 text-[10px] leading-5 text-[#5C5852]">To Visa ending 4242. Please allow 5–10 working days after your return is inspected.</p></div>
                <label className="flex items-start gap-2 text-[10px] leading-4 text-[#68715C]"><input required type="checkbox" name="policy" className="mt-0.5 accent-[#4A543E]" />I confirm the piece is unworn and accept the returns policy *</label>
                <button type="submit" disabled={selectedItems.length === 0} className="mt-4 w-full bg-[#4A543E] py-3 text-[10px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431] disabled:cursor-not-allowed disabled:bg-[#A5AB9A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Request return label</button>
                {submitted && <p role="status" className="mt-3 text-[10px] leading-4 text-[#4A543E]">Your return request is ready. We’ll email your label and packing instructions.</p>}
                <p className="mt-5 text-[9px] leading-4 text-[#7D7870]">We’ll email your label and packing instructions. Please send your parcel within 14 days of this request. Need a hand? <Link href="/contact" className="underline">Contact us →</Link></p>
              </aside>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
