"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { INITIAL_BAG_ITEMS } from "@/app/bag/data/bagData";

type AccountPageVariant = "sign-in" | "create-account" | "reset-password" | "overview";

const imageByVariant = {
  "sign-in": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=85",
  "create-account": "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
  "reset-password": "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85",
} as const;

const inputClass =
  "mt-1 w-full border border-[#E2DBD0] bg-white px-3 py-3 text-[13px] text-[#1C1B19] outline-none transition-colors placeholder:text-[#9A948A] focus:border-[#4A543E]";

function AuthShell({
  variant,
  children,
}: {
  variant: Exclude<AccountPageVariant, "overview">;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#FAF8F5] px-5 py-10 text-[#1C1B19] sm:px-8 sm:py-12 lg:px-14 lg:py-12">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
        <div className={`relative order-2 aspect-[4/5] overflow-hidden bg-[#EAE4DC] lg:order-1 ${variant === "reset-password" ? "lg:mt-0" : ""}`}>
          <Image src={imageByVariant[variant]} alt="Aurel jewellery detail" fill priority sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="order-1 self-center lg:order-2">
          {children}
        </div>
      </div>
    </main>
  );
}

export function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSignedIn(true);
  };

  return (
    <AuthShell variant="sign-in">
      <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">Home / Sign in</nav>
      <h1 className="mt-4 font-serif text-[34px] font-normal leading-tight tracking-[-0.02em] sm:text-[42px]">Welcome back.</h1>
      <p className="mt-2 text-[12px] text-[#7D7870]">Your favourites, your pieces, your Aurel.</p>
      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <label className="block"><span className="text-[10px] text-[#7D7870]">Email address *</span><input required type="email" defaultValue="alex.morgan@example.com" className={inputClass} /></label>
        <label className="block"><span className="text-[10px] text-[#7D7870]">Password *</span><input required type={showPassword ? "text" : "password"} defaultValue="password123" className={inputClass} /><span className="mt-2 flex gap-2 text-[10px] text-[#68715C]"><button type="button" onClick={() => setShowPassword((value) => !value)} className="underline underline-offset-2">{showPassword ? "Hide" : "Show"} password</button><span>·</span><Link href="/reset-password" className="underline underline-offset-2">Forgot password?</Link></span></label>
        <label className="flex items-center gap-2 pt-3 text-[12px] text-[#68715C]"><input type="checkbox" className="accent-[#4A543E]" />Keep me signed in on this device</label>
        <button type="submit" className="w-full bg-[#4A543E] py-3.5 text-[12px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431]">Sign in</button>
        {signedIn && <p role="status" className="text-[11px] text-[#4A543E]">Signed in successfully. Your account overview is ready.</p>}
      </form>
      <div className="mt-4 border-t border-[#E2DBD0] pt-5"><p className="text-[12px]">New to Aurel?</p><p className="mt-4 text-[11px] leading-5 text-[#7D7870]">Save the pieces you love, follow your orders and enjoy a more personal experience.</p><Link href="/create-account" className="mt-4 block w-full border border-[#DDD7CE] bg-transparent py-3 text-center text-[12px] font-medium transition-colors hover:border-[#1C1B19]">Create an account</Link></div>
      <p className="mt-5 text-[10px] text-[#5C5852]">Your privacy matters. Read our <Link href="/privacy" className="underline">Privacy policy</Link>.</p>
    </AuthShell>
  );
}

export function CreateAccountPage() {
  const [created, setCreated] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCreated(true);
  };

  return (
    <AuthShell variant="create-account">
      <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">Home / Create account</nav>
      <h1 className="mt-4 font-serif text-[34px] font-normal leading-tight tracking-[-0.02em] sm:text-[42px]">Make yourself at home.</h1>
      <p className="mt-2 text-[12px] text-[#7D7870]">A little space for the things you love.</p>
      <p className="mt-5 text-[10px] text-[#5C5852]">* Required fields</p>
      <form onSubmit={handleSubmit} className="mt-3 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2"><label><span className="text-[10px] text-[#7D7870]">First name *</span><input required defaultValue="Alex" className={inputClass} /></label><label><span className="text-[10px] text-[#7D7870]">Last name *</span><input required defaultValue="Morgan" className={inputClass} /></label></div>
        <label className="block"><span className="text-[10px] text-[#7D7870]">Email address *</span><input required type="email" defaultValue="alex.morgan@example.com" className={inputClass} /></label>
        <label className="block"><span className="text-[10px] text-[#B45E4D]">Create password *</span><input required minLength={8} type="password" defaultValue="••••••" className={`${inputClass} border-[#B45E4D]`} /><span className="mt-1 block text-[10px] text-[#B45E4D]">Use at least 8 characters, including a letter and a number.</span></label>
        <p className="text-[10px] text-[#B45E4D]">Your password is too short. Add at least 2 more characters.</p>
        <label className="flex items-start gap-2 pt-1 text-[12px] text-[#68715C]"><input required type="checkbox" defaultChecked className="mt-0.5 accent-[#4A543E]" />I agree to the Terms of use and Privacy policy *</label>
        <label className="flex items-center gap-2 pt-2 text-[12px] text-[#68715C]"><input type="checkbox" className="accent-[#4A543E]" />Send me collection news and styling stories (optional)</label>
        <button type="submit" className="w-full bg-[#4A543E] py-3.5 text-[12px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431]">Create account</button>
        {created && <p role="status" className="text-[11px] text-[#4A543E]">Your account details are ready to submit.</p>}
      </form>
      <p className="mt-4 text-[11px]">Already part of Aurel? <Link href="/sign-in" className="underline underline-offset-2">Sign in →</Link></p><p className="mt-5 text-[10px] leading-5 text-[#7D7870]">We only use your details to manage your account. You can update your preferences at any time.</p>
    </AuthShell>
  );
}

export function ResetPasswordPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <AuthShell variant="reset-password">
      <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">Home / Sign in / Reset password</nav>
      <h1 className="mt-4 font-serif text-[34px] font-normal leading-tight tracking-[-0.02em] sm:text-[42px]">A fresh start.</h1>
      <p className="mt-2 text-[12px] text-[#7D7870]">Forgotten your password? We’ll help you find your way back.</p>
      <form onSubmit={handleSubmit} className="mt-5"><label className="block"><span className="text-[10px] text-[#7D7870]">Email address *</span><input required type="email" defaultValue="alex.morgan@example.com" className={inputClass} /></label><button type="submit" className="mt-4 w-full bg-[#4A543E] py-3.5 text-[12px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431]">Send reset link</button></form>
      {sent && <p role="status" className="mt-4 bg-[#EAEBE3] px-4 py-4 text-[11px] leading-5 text-[#68715C]">If an account exists for this email, you’ll receive a reset link. For your security, the link expires after 30 minutes.</p>}
      {!sent && <p className="mt-4 bg-[#EAEBE3] px-4 py-4 text-[11px] leading-5 text-[#68715C]">If an account exists for this email, you’ll receive a reset link. For your security, the link expires after 30 minutes.</p>}
      <p className="mt-5 text-[11px]">Check your spam folder too. Still need help? <Link href="/contact" className="underline underline-offset-2">Contact us →</Link></p><Link href="/sign-in" className="mt-5 block w-full border border-[#DDD7CE] py-3 text-center text-[12px] font-medium transition-colors hover:border-[#1C1B19]">← Back to sign in</Link><p className="mt-5 text-[10px] text-[#7D7870]">Never share your password or a reset link with anyone.</p>
    </AuthShell>
  );
}

export function OverviewPage() {
  const total = INITIAL_BAG_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="min-h-screen bg-[#FAF8F5] px-5 py-10 text-[#1C1B19] sm:px-8 sm:py-12 lg:px-14 lg:py-12">
      <div className="mx-auto max-w-[1160px]"><nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">Home / My account</nav><h1 className="mt-4 font-serif text-[34px] font-normal tracking-[-0.02em] sm:text-[42px]">Overview</h1>
        <div className="mt-5 grid gap-8 lg:grid-cols-[152px_minmax(0,1fr)]"><aside className="h-fit bg-[#EAE7DD] p-4 text-[11px]"><h2 className="text-[12px] font-semibold">Alex Morgan</h2><p className="mt-3 text-[10px]">alex.morgan@example.com</p><nav aria-label="Account navigation" className="mt-4 border-t border-[#D9D3C7] pt-3"><ul className="space-y-3"><li><Link href="/overview" className="font-medium">Overview ↗</Link></li><li><Link href="/account/orders">My orders</Link></li><li><Link href="/account/addresses">Addresses</Link></li><li><Link href="/account/preferences">Details &amp; preferences</Link></li><li><Link href="/wishlist">Wishlist</Link></li><li><Link href="/sign-in">Sign out</Link></li></ul></nav></aside>
          <div><h2 className="font-serif text-[31px] font-normal sm:text-[36px]">Hello again, Alex.</h2><p className="mt-2 text-[12px] text-[#7D7870]">Your Aurel, all in one place.</p><p className="mt-5 bg-[#EAEBE3] px-4 py-3 text-[11px] leading-5 text-[#68715C]">Your latest order is confirmed. We’ll let you know when your pieces are on their way.</p>
            <section id="orders" aria-labelledby="latest-order-heading" className="mt-4 border border-[#E2DBD0] bg-white p-4 sm:p-5"><h3 id="latest-order-heading" className="text-[13px] font-semibold">Latest order · AU-10428</h3><p className="mt-4 text-[10px] text-[#5C5852]">25 October 2026 · 2 pieces · £{total.toFixed(2)} · Confirmed</p><div className="mt-3 divide-y divide-[#E2DBD0]">{INITIAL_BAG_ITEMS.map((item) => <article key={item.id} className="flex gap-3 py-3 first:pt-0"><div className="relative h-[78px] w-[78px] shrink-0 overflow-hidden bg-[#EAE4DC]"><Image src={item.imageSrc} alt={item.name} fill sizes="78px" className="object-cover" /></div><div className="text-[10px] leading-4 text-[#5C5852]"><h4 className="text-[11px] font-semibold text-[#1C1B19]">{item.name}</h4><p>{item.variant}</p><p>£{item.price.toFixed(2)}</p><p>Quantity {item.quantity}</p></div></article>)}</div><Link href="/checkout/confirmation" className="mt-3 block w-full bg-[#4A543E] py-3 text-center text-[11px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431]">View order &amp; tracking</Link></section>
            <div className="mt-4 grid gap-4 sm:grid-cols-2"><section id="address" aria-labelledby="address-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5"><h3 id="address-heading" className="text-[12px] font-semibold">Delivery address</h3><address className="mt-4 not-italic text-[10px] leading-5 text-[#5C5852]">Alex Morgan<br />Flat 2, 24 Willow Lane<br />London N1 8QH<br />United Kingdom</address><button type="button" className="mt-4 w-full border border-[#DDD7CE] py-3 text-[10px] font-medium">Manage addresses</button></section><section id="preferences" aria-labelledby="preferences-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5"><h3 id="preferences-heading" className="text-[12px] font-semibold">Your preferences</h3><p className="mt-4 text-[10px] leading-5 text-[#5C5852]">alex.morgan@example.com<br />Collection emails: Off<br />Preferred currency: GBP £</p><button type="button" className="mt-4 w-full border border-[#DDD7CE] py-3 text-[10px] font-medium">Edit details &amp; preferences</button></section></div>
          </div>
        </div>
      </div>
    </main>
  );
}
