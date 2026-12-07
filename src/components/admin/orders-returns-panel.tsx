"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Bell, ClipboardList, Menu, Search } from "lucide-react";
import { MOCK_PRODUCTS } from "@/app/shop/data/mockProducts";
import { Sidebar } from "@/components/admin/admin-panel";

const orders = [
  ["AU-1048", "Maya Ellis", "31 Oct · 09:18", "£345.00", "Paid", "Unfulfilled"],
  ["AU-1047", "Oliver Reed", "31 Oct · 08:52", "£240.00", "Paid", "Packed"],
  ["AU-1046", "Amara Cole", "30 Oct · 17:40", "£130.00", "Paid", "Dispatched"],
  ["AU-1045", "Isla Hart", "30 Oct · 16:15", "£155.00", "Pending", "On hold"],
];

function Header({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-20 flex h-[60px] items-center justify-between border-b border-[#e3e1d9] bg-[#f8f7f2]/95 px-4 backdrop-blur sm:px-8 lg:px-10">
      <div className="flex items-center gap-3 text-[10px] text-[#777b71]">
        <button
          onClick={onMenu}
          aria-label="Open admin navigation"
          className="rounded p-2 hover:bg-[#ecece5] lg:hidden"
        >
          <Menu size={18} />
        </button>
        <span>Atelier workspace</span>
        <span>/</span>
        <span>Orders &amp; returns</span>
      </div>
      <div className="flex items-center gap-4 text-[#68715c]">
        <Bell size={16} strokeWidth={1.5} />
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e7eadc] text-[9px] font-medium">
          EW
        </span>
      </div>
    </header>
  );
}
function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#30352c] lg:flex">
      <Sidebar
        open={open}
        onClose={() => setOpen(false)}
        activeLabel="Orders & returns"
      />
      <div className="min-w-0 flex-1">
        <Header onMenu={() => setOpen(true)} />
        {children}
      </div>
    </div>
  );
}
function Status({
  children,
  tone = "green",
}: {
  children: React.ReactNode;
  tone?: "green" | "amber";
}) {
  return (
    <span
      className={`rounded-full px-2 py-1 text-[9px] ${tone === "amber" ? "bg-[#f4ecd7] text-[#765b2c]" : "bg-[#e8ebde] text-[#526044]"}`}
    >
      {children}
    </span>
  );
}
function Box({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded border border-[#dfddd5] bg-white p-4 sm:p-5 ${className}`}
    >
      <h2 className="font-serif text-[22px]">{title}</h2>
      {children}
    </section>
  );
}
function Field({
  label,
  value,
  wide = false,
}: {
  label: string;
  value: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`rounded border border-[#dedcd4] bg-[#faf9f5] p-3 ${wide ? "sm:col-span-2" : ""}`}
    >
      <p className="text-[9px] text-[#85887f]">{label}</p>
      <p className="mt-1 text-[10px] leading-5 text-[#363b32]">{value}</p>
    </div>
  );
}

export function OrdersQueue() {
  return (
    <Shell>
      <main className="mx-auto max-w-[1320px] px-4 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#7b806f]">
              Atelier operations
            </p>
            <h1 className="mt-3 font-serif text-[34px] leading-none sm:text-[40px]">
              Orders &amp; returns
            </h1>
            <p className="mt-3 text-[11px] text-[#777b71]">
              Every piece, every promise. Keep payment, packing and aftercare in
              step.
            </p>
          </div>
          <button className="inline-flex w-fit items-center gap-2 rounded bg-[#536044] px-4 py-3 text-[10px] font-medium text-white">
            <ClipboardList size={14} />
            Create order
          </button>
        </div>
        <section className="mt-7 rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
          <div>
            <h2 className="font-serif text-[23px]">Order queue</h2>
            <p className="mt-2 text-[9px] text-[#85887f]">
              100 orders this month · 12 ready to pack · 2 returns awaiting
              inspection
            </p>
          </div>
          <label className="mt-5 flex items-center gap-2 rounded border border-[#dedcd4] bg-[#faf9f5] px-3 py-2.5 text-[10px] text-[#85887f]">
            <Search size={14} />
            <span className="sr-only">Search orders</span>
            <input
              placeholder="Search order, customer or tracking reference"
              className="w-full bg-transparent outline-none placeholder:text-[#85887f]"
            />
          </label>
          <div className="mt-3 flex gap-1 overflow-x-auto text-[10px]">
            <button className="shrink-0 rounded bg-[#e8ebde] px-3 py-2.5 font-medium text-[#526044]">
              All orders
            </button>
            <button className="shrink-0 rounded px-3 py-2.5 text-[#777b71]">
              To fulfil · 12
            </button>
            <button className="shrink-0 rounded px-3 py-2.5 text-[#777b71]">
              On hold · 3
            </button>
            <button className="shrink-0 rounded px-3 py-2.5 text-[#777b71]">
              Returns · 2
            </button>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-[10px]">
              <thead className="bg-[#f8f7f2] text-[9px] text-[#73776c]">
                <tr>
                  {[
                    "Order / customer",
                    "Placed",
                    "Total",
                    "Payment",
                    "Fulfilment",
                  ].map((header) => (
                    <th key={header} className="px-2 py-3 font-medium">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((row) => (
                  <tr
                    key={row[0]}
                    className="group border-b border-[#e5e3dd] last:border-0 hover:bg-[#fbfaf7]"
                  >
                    <td className="px-2 py-3.5 font-medium text-[#363b32]">
                      <Link
                        href={`/admin/orders/${row[0]}`}
                        className="hover:text-[#526044]"
                      >
                        {row[0]} · {row[1]}
                      </Link>
                    </td>
                    <td className="px-2 py-3.5 text-[#73776c]">{row[2]}</td>
                    <td className="px-2 py-3.5 text-[#73776c]">{row[3]}</td>
                    <td className="px-2 py-3.5 text-[#73776c]">{row[4]}</td>
                    <td className="px-2 py-3.5 text-[#73776c]">
                      <Status tone={row[5] === "On hold" ? "amber" : "green"}>
                        {row[5]}
                      </Status>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Filter orders⌄
            </button>
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Print packing slips
            </button>
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Export orders
            </button>
          </div>
        </section>
      </main>
    </Shell>
  );
}

function ItemsCard() {
  return (
    <Box title="Purchased pieces">
      <p className="mt-2 text-[9px] text-[#85887f]">
        2 items · allocated at London atelier
      </p>
      <div className="mt-4 divide-y divide-[#e5e3dd]">
        <div className="flex gap-3 py-3 first:pt-0">
          <Image
            src={MOCK_PRODUCTS[0].imageSrc}
            alt="Sol Signet Ring"
            width={46}
            height={46}
            className="h-12 w-12 rounded object-cover"
          />
          <div className="flex-1 text-[10px]">
            <p className="font-medium">Sol Signet Ring</p>
            <p className="text-[9px] text-[#85887f]">
              14k yellow gold · M<br />
              AU-SOL-01-YG-M
            </p>
            <div className="mt-2 flex justify-between text-[#73776c]">
              <span>Quantity × unit price</span>
              <span>1 × £180.00</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3 py-3">
          <Image
            src={MOCK_PRODUCTS[4].imageSrc}
            alt="Tide Pearl Necklace"
            width={46}
            height={46}
            className="h-12 w-12 rounded object-cover"
          />
          <div className="flex-1 text-[10px]">
            <p className="font-medium">Tide Pearl Necklace</p>
            <p className="text-[9px] text-[#85887f]">
              Gold vermeil · one size
              <br />
              AU-TID-01-GV-OS
            </p>
            <div className="mt-2 flex justify-between text-[#73776c]">
              <span>Quantity × unit price</span>
              <span>1 × £165.00</span>
            </div>
          </div>
        </div>
      </div>
      <dl className="mt-3 space-y-4 border-t border-[#e5e3dd] pt-4 text-[10px]">
        <div className="flex justify-between">
          <dt className="text-[#85887f]">Subtotal · VAT included</dt>
          <dd>£345.00</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#85887f]">Discount</dt>
          <dd>£0.00</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#85887f]">UK standard delivery</dt>
          <dd>£0.00</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#85887f]">Included VAT · 20%</dt>
          <dd>£57.50</dd>
        </div>
        <div className="flex justify-between border-t border-[#e5e3dd] pt-4 font-medium">
          <dt>Total / paid</dt>
          <dd>£345.00 / £345.00</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#85887f]">Outstanding balance</dt>
          <dd>£0.00</dd>
        </div>
      </dl>
    </Box>
  );
}
function CustomerCard() {
  return (
    <Box title="Customer & delivery">
      <div className="mt-4 space-y-3">
        <Field label="Customer" value="Maya Ellis · returning customer" />
        <p className="text-[10px] leading-6">
          maya.ellis@example.com
          <br />
          +44 7700 900148
        </p>
        <Field
          label="Delivery address"
          value={"Maya Ellis\n18 Willow Lane\nBristol BS1 4AB\nUnited Kingdom"}
          wide
        />
        <div className="flex justify-between text-[10px]">
          <span className="text-[#85887f]">Shipping service</span>
          <span>UK standard · free over £150</span>
        </div>
        <div className="flex justify-between text-[10px]">
          <span className="text-[#85887f]">Billing address</span>
          <span>Same as delivery</span>
        </div>
        <Field
          label="Gift message"
          value="A little something, just for you. — Maya"
          wide
        />
        <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
          View customer history
        </button>
      </div>
    </Box>
  );
}
function PackingCard() {
  return (
    <Box title="Packing & tracking">
      <p className="mt-2 text-[9px] text-[#85887f]">
        Payment captured · fulfilment has not started
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Pack from" value="London atelier⌄" wide />
        <label className="flex items-center gap-2 text-[10px]">
          <input type="checkbox" />
          Check both variants and quantities
        </label>
        <label className="flex items-center gap-2 text-[10px]">
          <input type="checkbox" />
          Include gift box and handwritten note
        </label>
        <label className="flex items-center gap-2 text-[10px]">
          <input type="checkbox" />
          Inspect finish and secure packaging
        </label>
        <Field label="Carrier" value="Royal Mail⌄" />
        <Field label="Tracking number" value="Not added" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
          Print packing slip
        </button>
        <button className="rounded bg-[#536044] px-3 py-2 text-[9px] font-medium text-white">
          Create shipping label
        </button>
        <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
          Mark packed
        </button>
      </div>
      <div className="mt-3 rounded bg-[#e8ebde] px-3 py-3 text-[9px] text-[#566049]">
        <strong>No dispatch notification sent</strong>
        <br />
        <span className="text-[#707661]">
          Tracking will be shared with Maya only after you confirm dispatch.
        </span>
      </div>
    </Box>
  );
}
function TimelineCard() {
  return (
    <Box title="Order timeline">
      <p className="mt-2 text-[9px] text-[#85887f]">All times Europe/London</p>
      <ol className="mt-4 divide-y divide-[#e5e3dd] text-[10px]">
        <li className="py-3 first:pt-0">
          <p className="text-[9px] text-[#85887f]">31 Oct · 09:20</p>
          <strong>Stock reserved</strong>
          <p>1 Sol / M and 1 Tide allocated at London.</p>
        </li>
        <li className="py-3">
          <p className="text-[9px] text-[#85887f]">31 Oct · 09:19</p>
          <strong>Payment captured</strong>
          <p>£345.00 · Visa ending 4242 · TX-1048</p>
        </li>
        <li className="py-3">
          <p className="text-[9px] text-[#85887f]">31 Oct · 09:18</p>
          <strong>Order placed</strong>
          <p>Online store · confirmation email sent.</p>
        </li>
      </ol>
      <Field
        label="Internal note"
        value="Add a note visible to staff only..."
      />
      <button className="mt-3 rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
        Add note
      </button>
    </Box>
  );
}
function ReturnsCard() {
  return (
    <Box title="Returns & refund review" className="mt-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="text-[9px] text-[#85887f]">
          RMA-014 · Order AU-1032 · Maya Ellis · requested 29 Oct
        </p>
        <button className="text-[9px] text-[#526044]">All returns →</button>
      </div>
      <div className="mt-4 grid gap-5 lg:grid-cols-2">
        <div className="flex gap-3">
          <Image
            src={MOCK_PRODUCTS[0].imageSrc}
            alt="Sol Signet Ring"
            width={46}
            height={46}
            className="h-12 w-12 rounded object-cover"
          />
          <div className="text-[10px]">
            <p className="font-medium">Sol Signet Ring · 14k yellow gold / N</p>
            <p className="text-[9px] text-[#85887f]">
              AU-SOL-01-YG-N · 1 unit · £180.00
            </p>
            <Status tone="amber">Awaiting approval</Status>
          </div>
        </div>
        <dl className="space-y-3 text-[10px]">
          <div className="flex justify-between">
            <dt className="text-[#85887f]">Original amount paid</dt>
            <dd>£180.00</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#85887f]">Item refund · incl. VAT</dt>
            <dd>£180.00</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#85887f]">VAT reversal included</dt>
            <dd>£30.00</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#85887f]">Shipping refund</dt>
            <dd>£0.00</dd>
          </div>
          <div className="flex justify-between border-t border-[#e5e3dd] pt-3 font-medium">
            <dt>Refund to Visa · 4242</dt>
            <dd>£180.00</dd>
          </div>
        </dl>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Original delivery" value="12 Oct · £0.00" />
        <Field label="Return reason" value="Size too large" />
        <Field
          label="Inspection result"
          value="Unworn · original packaging · passed⌄"
        />
        <Field
          label="Restock after approval"
          value="Yes · London atelier · +1 unit⌄"
        />
      </div>
      <p className="mt-3 text-[9px] text-[#85887f]">
        Within 30 days. Not personalised. No stock or payment changes have been
        posted.
      </p>
      <div className="mt-4 rounded bg-[#f4ecd7] px-3 py-3 text-[9px] text-[#765b2c]">
        <strong>Review before approving</strong>
        <br />
        <span>
          Approval issues a £180 refund to the original payment method and
          restocks one inspected unit.
        </span>
      </div>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button className="rounded bg-[#536044] px-3 py-2 text-[9px] font-medium text-white">
          Review &amp; approve refund
        </button>
        <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
          Request more information
        </button>
        <button className="rounded border border-[#c97063] px-3 py-2 text-[9px] text-[#a25349]">
          Decline return
        </button>
      </div>
    </Box>
  );
}

export function OrderDetail({ orderId }: { orderId: string }) {
  return (
    <Shell>
      <main className="mx-auto max-w-[1320px] px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-2 text-[10px] text-[#68715c]"
        >
          <ArrowLeft size={14} />
          Back to order queue
        </Link>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-[32px] leading-none sm:text-[38px]">
              Order {orderId}
            </h1>
            <p className="mt-3 text-[9px] text-[#85887f]">
              Placed 31 Oct 2026 · Online store · Maya Ellis
            </p>
          </div>
          <div className="flex gap-2">
            <Status>Paid</Status>
            <Status tone="amber">Unfulfilled</Status>
          </div>
        </div>
        <section className="mt-5 grid gap-4 xl:grid-cols-2">
          <ItemsCard />
          <CustomerCard />
        </section>
        <section className="mt-4 grid gap-4 xl:grid-cols-2">
          <PackingCard />
          <TimelineCard />
        </section>
        <ReturnsCard />
        <footer className="mt-5 border-t border-[#e5e3dd] pt-4 text-[9px] text-[#85887f]">
          Illustrative operations only · GBP £ · Europe/London · 31 Oct 2026
        </footer>
      </main>
    </Shell>
  );
}
