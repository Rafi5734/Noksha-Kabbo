"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

const accountLinks = [
  { label: "Overview", href: "/overview" },
  { label: "My orders", href: "/account/orders" },
  { label: "Addresses", href: "/account/addresses" },
  { label: "Details & preferences", href: "/account/preferences" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Sign out", href: "/sign-in" },
];

const inputClass = "mt-1 w-full border border-[#E2DBD0] bg-white px-3 py-3 text-[12px] text-[#1C1B19] outline-none transition-colors placeholder:text-[#9A948A] focus:border-[#4A543E] focus:ring-1 focus:ring-[#4A543E]";

export default function AddressesPage() {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [removed, setRemoved] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
    setEditing(false);
    setRemoved(false);
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] px-5 py-8 text-[#1C1B19] sm:px-8 sm:py-12 lg:px-14">
      <div className="mx-auto max-w-[1160px]">
        <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">
          <Link href="/" className="hover:underline">Home</Link> / <Link href="/overview" className="hover:underline">My account</Link> / Addresses
        </nav>
        <h1 className="mt-4 font-serif text-[35px] font-normal tracking-[-0.02em] sm:text-[44px]">Addresses</h1>

        <div className="mt-6 grid gap-8 lg:grid-cols-[152px_minmax(0,1fr)] lg:gap-10">
          <aside aria-label="Account details" className="h-fit bg-[#EAE7DD] p-4 text-[11px]">
            <h2 className="text-[12px] font-semibold">Alex Morgan</h2>
            <p className="mt-3 break-words text-[10px]">alex.morgan@example.com</p>
            <nav aria-label="Account navigation" className="mt-4 border-t border-[#D9D3C7] pt-3">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
                {accountLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} aria-current={link.label === "Addresses" ? "page" : undefined} className={`hover:underline ${link.label === "Addresses" ? "font-medium text-[#4A543E]" : "text-[#3E3B37]"}`}>
                      {link.label}{link.label === "Addresses" ? " ↗" : ""}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="min-w-0">
            <p className="text-[12px] text-[#7D7870]">A familiar destination, or somewhere new.</p>
            {saved && <p role="status" className="mt-4 bg-[#EAEBE3] px-4 py-3 text-[11px] leading-5 text-[#68715C]">Your address has been saved.</p>}
            <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
              <section aria-labelledby="saved-address-heading" className="h-fit border border-[#E2DBD0] bg-white p-4 sm:p-5">
                <p className="text-[9px] font-medium uppercase tracking-[0.08em] text-[#7D8870]">Default delivery &amp; billing</p>
                <h2 id="saved-address-heading" className="mt-4 text-[13px] font-semibold">Home</h2>
                {!removed ? (
                  <>
                    <address className="mt-4 not-italic text-[11px] leading-5 text-[#3E3B37]">Alex Morgan<br />Flat 2, 24 Willow Lane<br />London N1 8QH<br />United Kingdom<br /><span className="mt-2 block">+44 7700 900 123</span></address>
                    <button type="button" onClick={() => { setEditing(true); setSaved(false); }} className="mt-4 w-full border border-[#DDD7CE] bg-[#FAF8F5] py-3 text-[11px] font-medium transition-colors hover:border-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Edit address</button>
                    <button type="button" onClick={() => setRemoved(true)} className="mt-4 text-[10px] text-[#5C5852] underline underline-offset-2 hover:text-[#1C1B19]">Remove · Add another address</button>
                  </>
                ) : (
                  <div className="mt-4 border-t border-[#E2DBD0] pt-4 text-[11px] text-[#5C5852]">
                    <p>This address has been removed from your account.</p>
                    <button type="button" onClick={() => setRemoved(false)} className="mt-4 underline underline-offset-2">Undo</button>
                  </div>
                )}
              </section>

              <section aria-labelledby="address-form-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5">
                <h2 id="address-form-heading" className="text-[13px] font-semibold">{editing ? "Edit address" : "Add a new address"}</h2>
                <p className="mt-4 text-[10px] text-[#5C5852]">* Required fields</p>
                <form onSubmit={handleSubmit} className="mt-3 space-y-3">
                  <label className="block"><span className="text-[10px] text-[#7D7870]">Address label (optional)</span><input name="label" defaultValue="Work" className={inputClass} /></label>
                  <label className="block"><span className="text-[10px] text-[#7D7870]">Full name *</span><input name="name" required defaultValue="Alex Morgan" className={inputClass} /></label>
                  <label className="block"><span className="text-[10px] text-[#7D7870]">Country / region *</span><select name="country" defaultValue="United Kingdom" className={inputClass}><option>United Kingdom</option><option>Bangladesh</option><option>United States</option></select></label>
                  <label className="block"><span className="text-[10px] text-[#7D7870]">Address line 1 *</span><input name="address-line-1" required defaultValue="12 Studio Street" className={inputClass} /></label>
                  <label className="block"><span className="text-[10px] text-[#7D7870]">Address line 2 (optional)</span><input name="address-line-2" defaultValue="Studio 4" className={inputClass} /></label>
                  <div className="grid gap-3 sm:grid-cols-2"><label className="block"><span className="text-[10px] text-[#7D7870]">Town / city *</span><input name="city" required defaultValue="London" className={inputClass} /></label><label className="block"><span className="text-[10px] text-[#7D7870]">Postcode *</span><input name="postcode" required defaultValue="E2 7AX" className={inputClass} /></label></div>
                  <label className="block"><span className="text-[10px] text-[#7D7870]">Phone (optional)</span><input name="phone" type="tel" defaultValue="+44 7700 900 123" className={inputClass} /></label>
                  <label className="flex items-start gap-2 pt-2 text-[10px] text-[#68715C]"><input type="checkbox" name="default" className="mt-0.5 accent-[#4A543E]" />Set as default delivery address</label>
                  <button type="submit" className="w-full bg-[#4A543E] py-3 text-[11px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">{editing ? "Save address" : "Save new address"}</button>
                  {editing && <button type="button" onClick={() => setEditing(false)} className="w-full border border-[#DDD7CE] bg-[#FAF8F5] py-3 text-[11px] font-medium transition-colors hover:border-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Cancel</button>}
                </form>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
