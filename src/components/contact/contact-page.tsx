"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

const inputClass = "mt-1 w-full border border-[#E2DBD0] bg-white px-3 py-3 text-[12px] text-[#1C1B19] outline-none transition-colors placeholder:text-[#9A948A] focus:border-[#4A543E] focus:ring-1 focus:ring-[#4A543E]";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] px-5 py-10 text-[#1C1B19] sm:px-8 sm:py-14 lg:px-14 lg:py-16">
      <div className="mx-auto max-w-[1160px]">
        <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">
          <Link href="/" className="hover:underline">Home</Link> / Client services / Contact
        </nav>
        <header className="mt-4 max-w-3xl">
          <h1 className="font-serif text-[36px] font-normal leading-tight tracking-[-0.02em] sm:text-[48px]">A little help, from a real person.</h1>
          <p className="mt-3 text-[12px] leading-5 text-[#7D7870]">From finding your size to following a parcel, we’re here for the details.</p>
        </header>

        <div className="mt-7 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
          <aside className="space-y-4">
            <section aria-labelledby="contact-details-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5">
              <h2 id="contact-details-heading" className="text-[13px] font-semibold">Write to us</h2>
              <a href="mailto:care@aurel.example" className="mt-4 block text-[11px] text-[#68715C] hover:underline">care@aurel.example</a>
              <p className="mt-4 text-[10px] leading-5 text-[#3E3B37]">Monday–Friday, 09:00–17:00 UK time. We aim to reply within 2 working days.</p>
              <p className="mt-4 text-[10px] leading-5 text-[#5C5852]">Concept contact address · Not a live service</p>
            </section>

            <section aria-labelledby="help-links-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5">
              <h2 id="help-links-heading" className="text-[13px] font-semibold">Before you write</h2>
              <nav aria-label="Customer service links" className="mt-4 text-[10px] leading-5 text-[#3E3B37]"><ul><li><Link href="/account/orders" className="hover:underline">Track an order →</Link></li><li><Link href="/delivery-returns" className="hover:underline">Delivery &amp; returns →</Link></li><li><Link href="/shop" className="hover:underline">Ring sizing &amp; jewellery care →</Link></li><li><Link href="/faqs" className="hover:underline">Frequently asked questions →</Link></li></ul></nav>
            </section>

            <p className="bg-[#EAEBE3] px-4 py-4 text-[10px] leading-5 text-[#68715C]">For order enquiries, include your order number. Please never send card details or passwords.</p>
          </aside>

          <section aria-labelledby="contact-form-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5 lg:p-6">
            <h2 id="contact-form-heading" className="text-[15px] font-semibold">Send us a note.</h2>
            <p className="mt-4 text-[10px] text-[#5C5852]">* Required fields</p>
            <form onSubmit={handleSubmit} className="mt-3 space-y-3">
              <label className="block"><span className="text-[10px] text-[#7D7870]">Full name *</span><input name="name" required defaultValue="Alex Morgan" autoComplete="name" className={inputClass} /></label>
              <label className="block"><span className="text-[10px] text-[#7D7870]">Email address *</span><input name="email" required type="email" defaultValue="alex.morgan@example.com" autoComplete="email" className={inputClass} /></label>
              <label className="block"><span className="text-[10px] text-[#7D7870]">How can we help? *</span><select name="topic" required defaultValue="Product & sizing advice" className={inputClass}><option>Product &amp; sizing advice</option><option>Order &amp; delivery</option><option>Returns &amp; exchanges</option><option>Jewellery care</option><option>Something else</option></select></label>
              <label className="block"><span className="text-[10px] text-[#7D7870]">Order number (optional)</span><input name="order-number" defaultValue="AU-10428" autoComplete="off" className={inputClass} /></label>
              <label className="block"><span className="text-[10px] text-[#7D7870]">Your message *</span><textarea name="message" required rows={5} defaultValue="Could you help me compare ring sizes M and N?" className={`${inputClass} resize-y`} /></label>
              <label className="block text-[10px] text-[#5C5852]"><span>Attachments (optional) · Add a photo · JPG/PNG, max 5 MB</span><input name="attachment" type="file" accept="image/jpeg,image/png" className="mt-2 block w-full text-[10px] file:mr-3 file:border-0 file:bg-[#F5F1EB] file:px-3 file:py-2 file:text-[10px] file:text-[#3E3B37]" /></label>
              <label className="flex items-start gap-2 pt-2 text-[10px] text-[#68715C]"><input required type="checkbox" name="privacy" className="mt-0.5 accent-[#4A543E]" />I’ve read the <Link href="/privacy" className="underline underline-offset-2">Privacy policy</Link> *</label>
              <button type="submit" className="w-full bg-[#4A543E] py-3 text-[11px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Send message</button>
              {sent && <p role="status" className="bg-[#EAEBE3] px-4 py-3 text-[11px] leading-5 text-[#68715C]">Thanks — your message is with our client team. We’ll reply within 2 working days.</p>}
            </form>
            <p className="mt-4 text-[10px] text-[#5C5852]">We’ll send a copy to your email so the conversation stays together.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
