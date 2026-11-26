"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { INITIAL_BAG_ITEMS } from "@/app/bag/data/bagData";

const inputClass =
  "mt-1 w-full border border-[#E2DBD0] bg-white px-3 py-3 text-[13px] text-[#1C1B19] outline-none transition-colors placeholder:text-[#9A948A] focus:border-[#4A543E]";

export default function CheckoutForm() {
  const router = useRouter();
  const [email, setEmail] = useState("alex.morgan@example.com");
  const [firstName, setFirstName] = useState("Alex");
  const [lastName, setLastName] = useState("Morgan");
  const [country, setCountry] = useState("United Kingdom");
  const [address, setAddress] = useState("24 Willow Lane");
  const [addressTwo, setAddressTwo] = useState("Flat 2");
  const [town, setTown] = useState("London");
  const [postcode, setPostcode] = useState("N1 8QH");
  const [phone, setPhone] = useState("+44 7700 900 123");
  const [updates, setUpdates] = useState(false);
  const [delivery, setDelivery] = useState<"standard" | "express">("standard");

  const itemCount = INITIAL_BAG_ITEMS.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = INITIAL_BAG_ITEMS.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryCost = delivery === "express" ? 8 : 0;
  const total = subtotal + deliveryCost;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/checkout/payment");
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1C1B19]">
      <nav aria-label="Checkout progress" className="border-b border-[#D9DDD0] bg-[#EAEBE3]">
        <ol className="mx-auto flex max-w-[1160px] items-center gap-3 overflow-x-auto px-5 py-4 text-[10px] font-medium tracking-[0.02em] text-[#66705A] sm:gap-5 sm:px-8 sm:text-[11px]">
          <li className="whitespace-nowrap">01&nbsp; Contact &amp; delivery</li>
          <li aria-hidden="true">→</li>
          <li className="whitespace-nowrap">02&nbsp; Payment</li>
          <li aria-hidden="true">→</li>
          <li className="whitespace-nowrap">03&nbsp; Confirmation</li>
        </ol>
      </nav>

      <div className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8 sm:py-12 lg:px-0 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_282px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_310px] xl:gap-12">
          <form onSubmit={handleSubmit} noValidate={false}>
            <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">
              <Link href="/bag" className="hover:text-[#1C1B19]">Bag</Link>
              <span className="mx-1.5" aria-hidden="true">/</span>
              <span>Contact &amp; delivery</span>
            </nav>

            <header className="mt-4">
              <h1 className="font-serif text-[34px] font-normal leading-tight tracking-[-0.02em] sm:text-[42px]">
                Where shall we send your pieces?
              </h1>
              <p className="mt-2 text-[12px] text-[#7D7870]">
                Guest checkout · Already have an account? <button type="button" className="underline underline-offset-2">Sign in →</button>
              </p>
            </header>

            <section aria-labelledby="contact-heading" className="mt-7">
              <h2 id="contact-heading" className="text-[16px] font-semibold">01 · Your contact details</h2>
              <label className="mt-4 block border border-[#E2DBD0] bg-white px-3 py-2">
                <span className="block text-[10px] text-[#7D7870]">Email address *</span>
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-0.5 w-full bg-transparent text-[13px] outline-none" />
                <span className="block text-[10px] text-[#7D7870]">Order updates and your receipt will be sent here.</span>
              </label>
              <label className="mt-5 flex items-center gap-2 text-[12px] text-[#68715C]">
                <input type="checkbox" checked={updates} onChange={(e) => setUpdates(e.target.checked)} className="accent-[#4A543E]" />
                Email me occasional Aurel stories
              </label>
            </section>

            <section aria-labelledby="address-heading" className="mt-7">
              <h2 id="address-heading" className="text-[16px] font-semibold">02 · Delivery address</h2>
              <p className="mt-4 text-[10px] text-[#7D7870]">* Required fields</p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <label><span className="text-[10px] text-[#7D7870]">First name *</span><input required value={firstName} onChange={(e) => setFirstName(e.target.value)} className={inputClass} /></label>
                <label><span className="text-[10px] text-[#7D7870]">Last name *</span><input required value={lastName} onChange={(e) => setLastName(e.target.value)} className={inputClass} /></label>
              </div>
              <label className="mt-4 block"><span className="text-[10px] text-[#7D7870]">Country / region *</span><select value={country} onChange={(e) => setCountry(e.target.value)} className={inputClass}><option>United Kingdom</option><option>Ireland</option><option>United States</option></select></label>
              <label className="mt-4 block"><span className="text-[10px] text-[#7D7870]">Address line 1 *</span><input required value={address} onChange={(e) => setAddress(e.target.value)} className={inputClass} /></label>
              <label className="mt-4 block"><span className="text-[10px] text-[#7D7870]">Address line 2 (optional)</span><input value={addressTwo} onChange={(e) => setAddressTwo(e.target.value)} className={inputClass} /></label>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label><span className="text-[10px] text-[#7D7870]">Town / city *</span><input required value={town} onChange={(e) => setTown(e.target.value)} className={inputClass} /></label>
                <label><span className="text-[10px] text-[#7D7870]">Postcode *</span><input required value={postcode} onChange={(e) => setPostcode(e.target.value)} className={`${inputClass} uppercase`} /><span className="mt-1 block text-[10px] text-[#7D7870]">✓ Postcode format looks correct</span></label>
              </div>
              <label className="mt-4 block"><span className="text-[10px] text-[#7D7870]">Phone number (optional)</span><input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} /><span className="mt-1 block text-[10px] text-[#7D7870]">Only used if the courier needs to contact you.</span></label>
            </section>

            <section aria-labelledby="delivery-heading" className="mt-7">
              <h2 id="delivery-heading" className="text-[16px] font-semibold">03 · Delivery method</h2>
              <fieldset className="mt-4 border border-[#E2DBD0] bg-white p-4 sm:p-5">
                <legend className="sr-only">Choose delivery method</legend>
                <label className="flex cursor-pointer items-start gap-2 text-[12px] text-[#68715C]"><input type="radio" name="delivery" value="standard" checked={delivery === "standard"} onChange={() => setDelivery("standard")} className="mt-0.5 accent-[#4A543E]" /><span><strong className="font-medium">Standard · FREE</strong><span className="mt-6 block text-[#3E3B37]">3–5 working days · Estimated 28–30 October</span></span></label>
                <label className="mt-6 flex cursor-pointer items-start gap-2 text-[12px] text-[#68715C]"><input type="radio" name="delivery" value="express" checked={delivery === "express"} onChange={() => setDelivery("express")} className="mt-0.5 accent-[#4A543E]" /><span><strong className="font-medium">Express · £8.00</strong><span className="mt-6 block text-[#3E3B37]">1–2 working days · Estimated 27 October</span></span></label>
              </fieldset>
            </section>

            <p className="mt-5 bg-[#EAEBE3] px-4 py-3 text-[11px] leading-5 text-[#68715C]">Please check your address carefully. Fields with an error will show a clear message before you continue.</p>
            <button type="submit" className="mt-5 w-full bg-[#4A543E] py-3.5 text-[12px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431]">Continue to payment →</button>
            <p className="mt-4 text-[10px] text-[#5C5852]">Your details are used to fulfil your order. Read our <Link href="/privacy" className="underline">Privacy policy</Link>.</p>
          </form>

          <aside aria-labelledby="summary-heading" className="h-fit border border-[#E2DBD0] bg-white p-4 sm:p-5 lg:sticky lg:top-6">
            <h2 id="summary-heading" className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#7D7870]">Order summary · {itemCount} items</h2>
            <div className="mt-4 divide-y divide-[#E2DBD0]">
              {INITIAL_BAG_ITEMS.map((item) => (
                <div key={item.id} className="flex gap-3 py-3 first:pt-0 last:pb-4">
                  <div className="relative h-[84px] w-[84px] shrink-0 overflow-hidden bg-[#EAE4DC]"><Image src={item.imageSrc} alt={item.name} fill sizes="84px" className="object-cover" /></div>
                  <div className="min-w-0 text-[10px] leading-4 text-[#5C5852]"><h3 className="text-[11px] font-medium text-[#1C1B19]">{item.name}</h3><p>{item.variant}</p><p>£{item.price.toFixed(2)}</p><p>Quantity {item.quantity}</p></div>
                </div>
              ))}
            </div>
            <dl className="space-y-3 border-b border-[#E2DBD0] py-4 text-[11px] text-[#5C5852]"><div className="flex justify-between"><dt>Subtotal</dt><dd>£{subtotal.toFixed(2)}</dd></div><div className="flex justify-between"><dt>{delivery === "express" ? "Express delivery" : "Standard delivery"}</dt><dd>{deliveryCost ? `£${deliveryCost.toFixed(2)}` : "Free"}</dd></div></dl>
            <p className="mt-3 text-[10px] text-[#7D7870]">VAT included · No additional duties in the UK</p>
            <div className="mt-5 flex items-baseline justify-between border-t border-[#E2DBD0] pt-4"><span className="text-[16px] font-medium">Total</span><span className="font-serif text-[21px]">£{total.toFixed(2)}</span></div>
            <p className="mt-4 text-[10px] text-[#7D7870]">Secure checkout · 30-day returns on unworn pieces</p>
          </aside>
        </div>
      </div>
    </main>
  );
}
