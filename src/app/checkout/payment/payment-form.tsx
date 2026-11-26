"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { INITIAL_BAG_ITEMS } from "@/app/bag/data/bagData";

const inputClass =
  "mt-1 w-full border border-[#E2DBD0] bg-white px-3 py-3 text-[13px] text-[#1C1B19] outline-none transition-colors placeholder:text-[#9A948A] focus:border-[#4A543E]";

export default function PaymentForm() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<"card" | "apple-pay" | "paypal">("card");
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [expiry, setExpiry] = useState("09 / 28");
  const [securityCode, setSecurityCode] = useState("•••");
  const [cardName, setCardName] = useState("Alex Morgan");
  const [sameAddress, setSameAddress] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(true);

  const itemCount = INITIAL_BAG_ITEMS.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = INITIAL_BAG_ITEMS.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!termsAccepted) return;
    router.push("/checkout/confirmation");
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1C1B19]">
      <nav aria-label="Checkout progress" className="border-b border-[#D9DDD0] bg-[#EAEBE3]">
        <ol className="mx-auto flex max-w-[1160px] items-center gap-3 overflow-x-auto px-5 py-4 text-[10px] font-medium tracking-[0.02em] text-[#66705A] sm:gap-5 sm:px-8 sm:text-[11px]">
          <li className="whitespace-nowrap"><Link href="/checkout" className="hover:text-[#1C1B19]">01&nbsp; Contact &amp; delivery</Link></li>
          <li aria-hidden="true">→</li>
          <li className="whitespace-nowrap text-[#3E4933]">02&nbsp; Payment</li>
          <li aria-hidden="true">→</li>
          <li className="whitespace-nowrap">03&nbsp; Confirmation</li>
        </ol>
      </nav>

      <div className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8 sm:py-12 lg:px-0 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_282px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_310px] xl:gap-12">
          <form onSubmit={handleSubmit}>
            <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">
              <Link href="/bag" className="hover:text-[#1C1B19]">Bag</Link>
              <span className="mx-1.5" aria-hidden="true">/</span>
              <Link href="/checkout" className="hover:text-[#1C1B19]">Delivery</Link>
              <span className="mx-1.5" aria-hidden="true">/</span>
              <span>Payment</span>
            </nav>

            <header className="mt-4">
              <h1 className="font-serif text-[34px] font-normal leading-tight tracking-[-0.02em] sm:text-[42px]">The final little details.</h1>
              <p className="mt-2 text-[12px] text-[#7D7870]">Review your order and choose how to pay.</p>
            </header>

            <section aria-labelledby="delivery-summary-heading" className="mt-7 border border-[#E2DBD0] bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <h2 id="delivery-summary-heading" className="text-[13px] font-semibold">Contact &amp; delivery</h2>
                <Link href="/checkout" className="text-[12px] font-medium underline underline-offset-2">Edit →</Link>
              </div>
              <address className="mt-4 not-italic text-[12px] leading-5 text-[#3E3B37]">Alex Morgan · alex.morgan@example.com<br />Flat 2, 24 Willow Lane<br />London N1 8QH, United Kingdom<br />+44 7700 900 123</address>
              <div className="mt-4 border-t border-[#E2DBD0] pt-4 text-[12px] leading-5 text-[#3E3B37]">Standard delivery · FREE<br />Estimated arrival: 28–30 October 2026</div>
            </section>

            <section aria-labelledby="payment-heading" className="mt-7">
              <h2 id="payment-heading" className="text-[16px] font-semibold">Payment method</h2>
              <label className="mt-5 flex cursor-pointer items-center gap-2 text-[12px] text-[#68715C]"><input type="radio" name="payment-method" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} className="accent-[#4A543E]" />Credit or debit card</label>
              {paymentMethod === "card" && <div className="mt-5"><p className="text-[10px] text-[#5C5852]">Visa · Mastercard · American Express</p><label className="mt-4 block"><span className="text-[10px] text-[#7D7870]">Card number *</span><input required inputMode="numeric" autoComplete="cc-number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} className={inputClass} /></label><div className="mt-4 grid gap-4 sm:grid-cols-2"><label><span className="text-[10px] text-[#7D7870]">Expiry date *</span><input required autoComplete="cc-exp" value={expiry} onChange={(e) => setExpiry(e.target.value)} className={inputClass} /></label><label><span className="text-[10px] text-[#7D7870]">Security code *</span><input required autoComplete="cc-csc" value={securityCode} onChange={(e) => setSecurityCode(e.target.value)} className={inputClass} /></label></div><label className="mt-4 block"><span className="text-[10px] text-[#7D7870]">Name on card</span><input autoComplete="cc-name" value={cardName} onChange={(e) => setCardName(e.target.value)} className={inputClass} /></label><p className="mt-4 text-[10px] text-[#7D7870]">Illustrative payment details. Your card information is encrypted.</p></div>}
              <label className="mt-6 flex cursor-pointer items-center gap-2 border-t border-[#E2DBD0] pt-5 text-[12px] text-[#68715C]"><input type="radio" name="payment-method" checked={paymentMethod === "apple-pay"} onChange={() => setPaymentMethod("apple-pay")} className="accent-[#4A543E]" />Apple Pay</label>
              <label className="mt-6 flex cursor-pointer items-center gap-2 text-[12px] text-[#68715C]"><input type="radio" name="payment-method" checked={paymentMethod === "paypal"} onChange={() => setPaymentMethod("paypal")} className="accent-[#4A543E]" />PayPal</label>
            </section>

            <section aria-labelledby="billing-heading" className="mt-10 border-t border-[#E2DBD0] pt-7">
              <h2 id="billing-heading" className="text-[16px] font-semibold">Billing address</h2>
              <label className="mt-5 flex cursor-pointer items-center gap-2 text-[12px] text-[#68715C]"><input type="checkbox" checked={sameAddress} onChange={(e) => setSameAddress(e.target.checked)} className="accent-[#4A543E]" />Same as delivery address</label>
              {!sameAddress && <p className="mt-4 text-[11px] text-[#7D7870]">Enter a billing address before placing your order.</p>}
            </section>

            <section aria-labelledby="gift-heading" className="mt-7 border border-[#E2DBD0] bg-white p-4 sm:p-5"><div className="flex items-center justify-between gap-4"><h2 id="gift-heading" className="text-[13px] font-semibold">Gift note · Edit →</h2></div><p className="mt-4 text-[11px] text-[#3E3B37]">“A little gold for your everyday. With love, Alex.”</p><p className="mt-4 text-[10px] text-[#5C5852]">Complimentary box · Gift receipt without prices</p></section>

            <label className="mt-7 flex cursor-pointer items-start gap-2 text-[12px] text-[#68715C]"><input required type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} className="mt-0.5 accent-[#4A543E]" />I agree to the Terms of sale and Returns policy *</label>
            <p className="mt-6 bg-[#EAEBE3] px-4 py-3 text-[11px] leading-5 text-[#68715C]">By placing your order, you authorise a payment of £{subtotal.toFixed(2)}. No additional delivery charge. VAT is included.</p>
            <button type="submit" className="mt-5 w-full bg-[#4A543E] py-3.5 text-[12px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431]">Place order · Pay £{subtotal.toFixed(2)}</button>
            <p className="mt-5 text-[10px] text-[#5C5852]">🔒 Secure, encrypted payment. We never store your full card number.</p>
          </form>

          <aside aria-labelledby="summary-heading" className="h-fit border border-[#E2DBD0] bg-white p-4 sm:p-5 lg:sticky lg:top-6">
            <h2 id="summary-heading" className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#7D7870]">Order summary · {itemCount} items</h2>
            <div className="mt-4 divide-y divide-[#E2DBD0]">{INITIAL_BAG_ITEMS.map((item) => <div key={item.id} className="flex gap-3 py-3 first:pt-0 last:pb-4"><div className="relative h-[84px] w-[84px] shrink-0 overflow-hidden bg-[#EAE4DC]"><Image src={item.imageSrc} alt={item.name} fill sizes="84px" className="object-cover" /></div><div className="min-w-0 text-[10px] leading-4 text-[#5C5852]"><h3 className="text-[11px] font-medium text-[#1C1B19]">{item.name}</h3><p>{item.variant}</p><p>£{item.price.toFixed(2)}</p><p>Quantity {item.quantity}</p></div></div>)}</div>
            <dl className="space-y-3 border-b border-[#E2DBD0] py-4 text-[11px] text-[#5C5852]"><div className="flex justify-between"><dt>Subtotal</dt><dd>£{subtotal.toFixed(2)}</dd></div><div className="flex justify-between"><dt>Standard delivery</dt><dd>Free</dd></div></dl><p className="mt-3 text-[10px] text-[#7D7870]">VAT included · No additional duties in the UK</p><div className="mt-5 flex items-baseline justify-between border-t border-[#E2DBD0] pt-4"><span className="text-[16px] font-medium">Total</span><span className="font-serif text-[21px]">£{subtotal.toFixed(2)}</span></div><p className="mt-4 text-[10px] text-[#7D7870]">Secure checkout · 30-day returns on unworn pieces</p>
          </aside>
        </div>
      </div>
    </main>
  );
}
