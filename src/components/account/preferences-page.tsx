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

export default function PreferencesPage() {
  const [personalMessage, setPersonalMessage] = useState("");
  const [preferenceMessage, setPreferenceMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const submitPersonalDetails = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPersonalMessage("Your personal details have been saved.");
  };

  const submitPreferences = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPreferenceMessage("Your communication preferences have been saved.");
  };

  const submitPassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordMessage("Your password has been updated.");
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] px-5 py-8 text-[#1C1B19] sm:px-8 sm:py-12 lg:px-14">
      <div className="mx-auto max-w-[1160px]">
        <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">
          <Link href="/" className="hover:underline">Home</Link> / <Link href="/overview" className="hover:underline">My account</Link> / Details &amp; preferences
        </nav>
        <h1 className="mt-4 font-serif text-[35px] font-normal tracking-[-0.02em] sm:text-[44px]">Details &amp; preferences</h1>

        <div className="mt-6 grid gap-8 lg:grid-cols-[152px_minmax(0,1fr)] lg:gap-10">
          <aside aria-label="Account details" className="h-fit bg-[#EAE7DD] p-4 text-[11px]">
            <h2 className="text-[12px] font-semibold">Alex Morgan</h2>
            <p className="mt-3 break-words text-[10px]">alex.morgan@example.com</p>
            <nav aria-label="Account navigation" className="mt-4 border-t border-[#D9D3C7] pt-3">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
                {accountLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} aria-current={link.label === "Details & preferences" ? "page" : undefined} className={`hover:underline ${link.label === "Details & preferences" ? "font-medium text-[#4A543E]" : "text-[#3E3B37]"}`}>
                      {link.label}{link.label === "Details & preferences" ? " ↗" : ""}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="min-w-0">
            <p className="text-[12px] text-[#7D7870]">A few details to make your Aurel experience yours.</p>

            <section aria-labelledby="personal-details-heading" className="mt-5 border border-[#E2DBD0] bg-white p-4 sm:p-5">
              <h2 id="personal-details-heading" className="text-[14px] font-semibold">Personal details</h2>
              <form onSubmit={submitPersonalDetails} className="mt-4 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2"><label className="block"><span className="text-[10px] text-[#7D7870]">First name *</span><input name="first-name" required defaultValue="Alex" className={inputClass} /></label><label className="block"><span className="text-[10px] text-[#7D7870]">Last name *</span><input name="last-name" required defaultValue="Morgan" className={inputClass} /></label></div>
                <label className="block"><span className="text-[10px] text-[#7D7870]">Email address *</span><input name="email" required type="email" defaultValue="alex.morgan@example.com" className={inputClass} /><span className="mt-1 block text-[9px] text-[#7D7870]">Changing your email requires verification.</span></label>
                <label className="block"><span className="text-[10px] text-[#7D7870]">Phone number (optional)</span><input name="phone" type="tel" defaultValue="+44 7700 900 123" className={inputClass} /></label>
                <label className="block"><span className="text-[10px] text-[#7D7870]">Preferred currency</span><select name="currency" defaultValue="GBP" className={inputClass}><option value="GBP">GBP · British pound</option><option value="BDT">BDT · Bangladeshi taka</option><option value="USD">USD · US dollar</option></select></label>
                <button type="submit" className="w-full bg-[#4A543E] py-3 text-[11px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Save personal details</button>
                {personalMessage && <p role="status" className="text-[11px] text-[#4A543E]">{personalMessage}</p>}
              </form>
            </section>

            <section aria-labelledby="communication-heading" className="mt-4 border border-[#E2DBD0] bg-white p-4 sm:p-5">
              <h2 id="communication-heading" className="text-[14px] font-semibold">Communication preferences</h2>
              <form onSubmit={submitPreferences} className="mt-5">
                <fieldset className="space-y-4"><legend className="sr-only">Email preferences</legend><label className="flex items-start gap-2 text-[10px] text-[#68715C]"><input type="checkbox" name="collection-emails" className="mt-0.5 accent-[#4A543E]" />New collections and Aurel stories by email</label><label className="flex items-start gap-2 text-[10px] text-[#68715C]"><input type="checkbox" name="restock-alerts" defaultChecked className="mt-0.5 accent-[#4A543E]" />Product restock alerts for saved pieces</label></fieldset>
                <p className="mt-5 text-[10px] leading-5 text-[#5C5852]">Order and service emails are always sent so you don’t miss an important update. You can unsubscribe from marketing at any time.</p>
                <button type="submit" className="mt-4 w-full border border-[#DDD7CE] bg-[#FAF8F5] py-3 text-[11px] font-medium transition-colors hover:border-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Save preferences</button>
                {preferenceMessage && <p role="status" className="mt-3 text-[11px] text-[#4A543E]">{preferenceMessage}</p>}
              </form>
            </section>

            <section aria-labelledby="password-heading" className="mt-4 border border-[#E2DBD0] bg-white p-4 sm:p-5">
              <h2 id="password-heading" className="text-[14px] font-semibold">Change password</h2>
              <form onSubmit={submitPassword} className="mt-4 space-y-3">
                <label className="block"><span className="text-[10px] text-[#7D7870]">Current password *</span><input name="current-password" required type="password" defaultValue="password123" className={inputClass} /></label>
                <label className="block"><span className="text-[10px] text-[#7D7870]">New password *</span><input name="new-password" required minLength={8} type="password" placeholder="Enter a new password" className={inputClass} /><span className="mt-1 block text-[9px] text-[#7D7870]">At least 8 characters, including a letter and a number.</span></label>
                <label className="block"><span className="text-[10px] text-[#7D7870]">Confirm new password *</span><input name="confirm-password" required minLength={8} type="password" placeholder="Repeat your new password" className={inputClass} /></label>
                <button type="submit" className="w-full border border-[#DDD7CE] bg-[#FAF8F5] py-3 text-[11px] font-medium transition-colors hover:border-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Update password</button>
                {passwordMessage && <p role="status" className="text-[11px] text-[#4A543E]">{passwordMessage}</p>}
              </form>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
