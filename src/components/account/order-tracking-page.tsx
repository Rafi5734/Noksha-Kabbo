import Image from "next/image";
import Link from "next/link";
import { INITIAL_BAG_ITEMS } from "@/app/bag/data/bagData";

const order = {
  id: "AU-10428",
  placedOn: "25 October 2026",
  deliveryDate: "28–30 October 2026",
  payment: "Visa ending 4242",
  address: ["Alex Morgan", "Flat 2, 24 Willow Lane", "London N1 8QH, United Kingdom"],
};

const trackingSteps = [
  { title: "Order confirmed", detail: "25 October · 10:42 · Payment received", complete: true },
  { title: "Preparing your pieces", detail: "Next · Carefully checked and gift boxed", complete: false },
  { title: "Dispatched", detail: "We’ll email your tracking link", complete: false },
  { title: "Delivered", detail: `Estimated ${order.deliveryDate}`, complete: false },
];

const accountLinks = [
  { label: "Overview", href: "/overview" },
  { label: "My orders", href: "/account/orders" },
  { label: "Addresses", href: "/account/addresses" },
  { label: "Details & preferences", href: "/account/preferences" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Sign out", href: "/sign-in" },
];

export default function OrderTrackingPage() {
  const subtotal = INITIAL_BAG_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = INITIAL_BAG_ITEMS.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="min-h-screen bg-[#FAF8F5] px-5 py-8 text-[#1C1B19] sm:px-8 sm:py-12 lg:px-14">
      <div className="mx-auto max-w-[1160px]">
        <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]">
          <Link href="/" className="hover:underline">Home</Link> / <Link href="/overview" className="hover:underline">My account</Link> / <Link href="/account/orders" className="hover:underline">My orders</Link> / Order details
        </nav>

        <div className="mt-4 grid gap-8 lg:grid-cols-[152px_minmax(0,1fr)] lg:gap-10">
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
            <header>
              <p className="text-[10px] text-[#7D7870]">Order details &amp; tracking</p>
              <h1 className="mt-2 font-serif text-[34px] font-normal leading-tight tracking-[-0.02em] sm:text-[43px]">Order {order.id}</h1>
              <p className="mt-3 text-[10px] text-[#5C5852]">Placed {order.placedOn} · £{subtotal.toFixed(2)} · {order.payment}</p>
            </header>

            <p role="status" className="mt-5 bg-[#EAEBE3] px-4 py-3 text-[10px] leading-5 text-[#68715C]">Confirmed · Estimated delivery {order.deliveryDate}. Tracking will appear here when your order is dispatched.</p>

            <section aria-labelledby="tracking-heading" className="mt-4 border border-[#E2DBD0] bg-white p-4 sm:p-5">
              <h2 id="tracking-heading" className="text-[12px] font-semibold">From our atelier to your door.</h2>
              <ol className="mt-5 space-y-4">
                {trackingSteps.map((step, index) => (
                  <li key={step.title} className="relative flex gap-3 text-[10px] leading-4 text-[#5C5852]">
                    {index < trackingSteps.length - 1 && <span aria-hidden="true" className="absolute left-[5px] top-3 h-[calc(100%+16px)] w-px bg-[#D9D3C7]" />}
                    <span aria-hidden="true" className={`relative z-10 mt-1 h-2 w-2 shrink-0 rounded-full border ${step.complete ? "border-[#4A543E] bg-[#4A543E]" : "border-[#AAB19D] bg-[#FAF8F5]"}`} />
                    <span><strong className="font-medium text-[#3E3B37]">{step.title}</strong><span className="block">{step.detail}</span></span>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="items-heading" className="mt-4">
              <h2 id="items-heading" className="sr-only">Items in order {order.id}</h2>
              <div className="divide-y divide-[#E2DBD0] border-y border-[#E2DBD0]">
                {INITIAL_BAG_ITEMS.map((item) => (
                  <article key={item.id} className="flex gap-3 py-3 sm:gap-4">
                    <Link href={item.href} aria-label={`View ${item.name}`} className="relative h-[84px] w-[84px] shrink-0 overflow-hidden bg-[#EAE4DC] sm:h-[92px] sm:w-[92px]">
                      <Image src={item.imageSrc} alt={item.name} fill sizes="(max-width: 639px) 84px, 92px" className="object-cover" />
                    </Link>
                    <div className="self-center text-[10px] leading-4 text-[#5C5852]">
                      <Link href={item.href} className="text-[12px] font-semibold text-[#1C1B19] hover:underline">{item.name}</Link>
                      <p>{item.variant}</p><p>£{item.price.toFixed(2)}</p><p>Quantity {item.quantity}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <div className="mt-4 grid gap-4 md:grid-cols-[1.15fr_1fr]">
              <section aria-labelledby="delivery-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5">
                <h2 id="delivery-heading" className="text-[12px] font-semibold">Delivery details</h2>
                <address className="mt-4 not-italic text-[10px] leading-5 text-[#3E3B37]">{order.address.map((line) => <span key={line} className="block">{line}</span>)}<span className="mt-3 block border-t border-[#E2DBD0] pt-3">Standard delivery · FREE<br />+44 7700 900 123</span></address>
                <p className="mt-4 border-t border-[#E2DBD0] pt-3 text-[10px] text-[#5C5852]">Gift note included · Gift receipt without prices</p>
              </section>

              <section aria-labelledby="summary-heading" className="border border-[#E2DBD0] bg-white p-4 sm:p-5">
                <h2 id="summary-heading" className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#7D7870]">Order summary · {itemCount} items</h2>
                <dl className="mt-5 space-y-3 border-b border-[#E2DBD0] pb-4 text-[11px] text-[#5C5852]"><div className="flex justify-between"><dt>Subtotal</dt><dd>£{subtotal.toFixed(2)}</dd></div><div className="flex justify-between"><dt>Standard delivery</dt><dd>Free</dd></div></dl>
                <p className="mt-3 text-[10px] text-[#7D7870]">VAT included · No additional duties in the UK</p>
                <div className="mt-5 flex items-baseline justify-between border-t border-[#E2DBD0] pt-4"><span className="text-[16px] font-medium">Total</span><span className="font-serif text-[21px]">£{subtotal.toFixed(2)}</span></div>
                <p className="mt-4 text-[10px] text-[#7D7870]">Secure checkout · 30-day returns on unworn pieces</p>
              </section>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <button type="button" className="border border-[#DDD7CE] bg-white py-3 text-[11px] font-medium transition-colors hover:border-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Download receipt ↓</button>
              <Link href="/account/returns" className="border border-[#DDD7CE] bg-white py-3 text-center text-[11px] font-medium transition-colors hover:border-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Return or exchange</Link>
              <Link href="/contact" className="border border-[#DDD7CE] bg-white py-3 text-center text-[11px] font-medium transition-colors hover:border-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Need help with this order?</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
