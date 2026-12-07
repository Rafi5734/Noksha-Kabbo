"use client";

import { useState } from "react";
import { Bell, Menu, Search, PackagePlus } from "lucide-react";
import { Sidebar } from "@/components/admin/admin-panel";

const stockRows = [
  ["AU-SOL-01-YG-K", "London atelier", "3", "1", "2", "3"],
  ["AU-SOL-01-YG-K", "Bath stockroom", "1", "0", "1", "1"],
  ["AU-SOL-01-YG-L", "London atelier", "2", "1", "1", "3"],
  ["AU-SOL-01-YG-L", "Bath stockroom", "0", "0", "0", "1"],
  ["AU-SOL-01-YG-M", "London atelier", "8", "2", "6", "3"],
  ["AU-SOL-01-YG-M", "Bath stockroom", "2", "0", "2", "1"],
  ["AU-SOL-01-YG-N", "London atelier", "3", "0", "3", "3"],
  ["AU-SOL-01-YG-N", "Bath stockroom", "1", "0", "1", "1"],
  ["AU-SOL-01-YG-O", "London atelier", "1", "0", "1", "3"],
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
        <span>Inventory &amp; purchasing</span>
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
        activeLabel="Inventory & purchasing"
      />
      <div className="min-w-0 flex-1">
        <Header onMenu={() => setOpen(true)} />
        {children}
      </div>
    </div>
  );
}
function Card({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <article className="rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
      <p className="text-[9px] text-[#85887f]">{label}</p>
      <p className="mt-3 font-serif text-[27px] leading-none text-[#30352c]">
        {value}
      </p>
      <p className="mt-3 text-[9px] text-[#68715c]">{detail}</p>
    </article>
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

export default function InventoryPurchasingPanel() {
  return (
    <Shell>
      <main className="mx-auto max-w-[1320px] px-4 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#7b806f]">
              Atelier operations
            </p>
            <h1 className="mt-3 font-serif text-[34px] leading-none sm:text-[40px]">
              Inventory &amp; purchasing
            </h1>
            <p className="mt-3 text-[11px] text-[#777b71]">
              A clear chain of custody, from supplier to atelier to customer.
            </p>
          </div>
          <button className="inline-flex w-fit items-center gap-2 rounded bg-[#536044] px-4 py-3 text-[10px] font-medium text-white">
            <PackagePlus size={14} />
            Create purchase order
          </button>
        </div>
        <div className="mt-6 flex flex-wrap gap-2 text-[10px]">
          <button className="rounded border border-[#dedcd4] bg-white px-3 py-2.5">
            All locations⌄
          </button>
          <button className="rounded border border-[#dedcd4] bg-white px-3 py-2.5">
            Stock as of 31 Oct⌄
          </button>
          <button className="rounded border border-[#dedcd4] bg-white px-3 py-2.5">
            Export inventory
          </button>
        </div>
        <section className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Card
            label="Sol · on hand"
            value="21"
            detail="Across both locations"
          />
          <Card label="Reserved" value="4" detail="Allocated to open orders" />
          <Card
            label="Available to sell"
            value="17"
            detail="On hand less reserved"
          />
          <Card
            label="Incoming · PO-208"
            value="10"
            detail="Expected 4 November"
          />
        </section>
        <Box title="Stock by variant & location" className="mt-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <p className="text-[9px] text-[#85887f]">
              Filtered to Sol Signet Ring · 14k yellow gold · stock held in
              units
            </p>
            <button className="text-left text-[9px] text-[#526044]">
              Change product⌄
            </button>
          </div>
          <label className="mt-4 flex items-center gap-2 rounded border border-[#dedcd4] bg-[#faf9f5] px-3 py-2.5 text-[10px] text-[#85887f]">
            <Search size={14} />
            <span className="sr-only">Search stock</span>
            <input
              placeholder="Sol Signet Ring · search SKU or location"
              className="w-full bg-transparent outline-none placeholder:text-[#85887f]"
            />
          </label>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-[10px]">
              <thead className="bg-[#f8f7f2] text-[9px] text-[#73776c]">
                <tr>
                  {[
                    "Variant SKU",
                    "Location",
                    "On hand",
                    "Reserved",
                    "Available",
                    "Low-stock level",
                  ].map((header) => (
                    <th key={header} className="px-2 py-3 font-medium">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stockRows.map((row) => (
                  <tr
                    key={`${row[0]}-${row[1]}`}
                    className="border-b border-[#e5e3dd] last:border-0"
                  >
                    {row.map((cell, index) => (
                      <td
                        key={cell}
                        className={`px-2 py-3.5 ${index === 0 ? "font-medium text-[#363b32]" : "text-[#73776c]"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded bg-[#e8ebde] px-3 py-3 text-[9px] text-[#566049]">
            <strong>Unavailable metal</strong>
            <br />
            <span className="text-[#707661]">
              White gold / K–O: 0 on hand, 0 reserved and 0 available at both
              locations. Purchasing and stock alerts are disabled for these
              variants.
            </span>
          </div>
        </Box>
        <div className="mt-4 grid gap-4 xl:grid-cols-2">
          <Box title="Adjust stock">
            <p className="mt-2 text-[9px] text-[#85887f]">
              Draft adjustment · no stock has changed
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Variant" value="AU-SOL-01-YG-L⌄" wide />
              <Field label="Location" value="London atelier⌄" wide />
              <Field label="Adjustment type" value="Add units⌄" />
              <Field label="Quantity" value="3" />
              <Field label="Reason" value="Stock count correction⌄" wide />
              <Field
                label="Internal note · required"
                value="Three units found in gift-box storage."
                wide
              />
            </div>
            <div className="mt-4 flex justify-between text-[9px] text-[#777b71]">
              <span>On hand after adjustment</span>
              <strong>2 → 5</strong>
            </div>
            <div className="mt-2 flex justify-between text-[9px] text-[#777b71]">
              <span>Available after adjustment</span>
              <strong>1 → 4</strong>
            </div>
            <p className="mt-3 text-[9px] text-[#85887f]">
              Reserved stock stays at 1. Every saved adjustment records your
              name, reason and timestamp.
            </p>
            <button className="mt-4 w-full rounded bg-[#536044] py-3 text-[10px] font-medium text-white">
              Review adjustment
            </button>
          </Box>
          <Box title="Movement & adjustment history">
            <p className="mt-2 text-[9px] text-[#85887f]">
              Latest posted movements · London atelier
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[500px] text-left text-[9px]">
                <thead className="bg-[#f8f7f2] text-[#73776c]">
                  <tr>
                    <th className="px-2 py-3 font-medium">When / reference</th>
                    <th className="px-2 py-3 font-medium">Variant</th>
                    <th className="px-2 py-3 font-medium">Change</th>
                    <th className="px-2 py-3 font-medium">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [
                      "31 Oct · 08:40 / AU-1040",
                      "Sol / yellow / M",
                      "−1",
                      "Order dispatched",
                    ],
                    [
                      "30 Oct · 15:12 / ADJ-033",
                      "Sol / yellow / K",
                      "+1",
                      "Count correction · EW",
                    ],
                    [
                      "29 Oct · 11:05 / TR-018",
                      "Sol / yellow / M",
                      "−2",
                      "Transfer to Bath",
                    ],
                    [
                      "28 Oct · 10:30 / PO-206",
                      "Sol / yellow / L",
                      "+4",
                      "Goods received · JP",
                    ],
                  ].map((row) => (
                    <tr
                      key={row[0]}
                      className="border-b border-[#e5e3dd] last:border-0"
                    >
                      {row.map((cell) => (
                        <td
                          key={cell}
                          className="px-2 py-3 text-[#73776c] first:font-medium first:text-[#363b32]"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
                View all movements
              </button>
              <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
                Transfer between locations
              </button>
            </div>
          </Box>
        </div>
        <Box title="Purchase orders & suppliers" className="mt-4">
          <div className="flex justify-between">
            <p className="mt-2 text-[9px] text-[#85887f]">
              Costs exclude VAT · all suppliers shown are sample records
            </p>
            <button className="text-[9px] text-[#526044]">
              Supplier directory →
            </button>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-[10px]">
              <thead className="bg-[#f8f7f2] text-[9px] text-[#73776c]">
                <tr>
                  {[
                    "PO / supplier",
                    "Items",
                    "Expected",
                    "Receiving state",
                    "Cost",
                  ].map((header) => (
                    <th key={header} className="px-2 py-3 font-medium">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "PO-208 · North Studio Metals",
                    "Sol YG · 10 units",
                    "4 Nov 2026",
                    "Ordered · 0/10 received",
                    "£720.00",
                  ],
                  [
                    "PO-209 · Form Silver Studio",
                    "Arc SS · 8 units",
                    "7 Nov 2026",
                    "Draft · not sent",
                    "£304.00",
                  ],
                  [
                    "PO-207 · Coast Components",
                    "Tide · 12 units",
                    "28 Oct 2026",
                    "Received · 12/12",
                    "£696.00",
                  ],
                ].map((row) => (
                  <tr
                    key={row[0]}
                    className="border-b border-[#e5e3dd] last:border-0"
                  >
                    {row.map((cell) => (
                      <td
                        key={cell}
                        className="px-2 py-3.5 text-[#73776c] first:font-medium first:text-[#363b32]"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Box>
        <div className="mt-4 grid gap-4 xl:grid-cols-2">
          <Box title="Receive PO-208">
            <p className="mt-2 text-[9px] text-[#85887f]">
              North Studio Metals · delivery to London atelier
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[450px] text-left text-[9px]">
                <thead className="bg-[#f8f7f2] text-[#73776c]">
                  <tr>
                    {[
                      "Variant",
                      "Ordered",
                      "Received to date",
                      "Receive now",
                      "Unit cost",
                    ].map((header) => (
                      <th key={header} className="px-2 py-3 font-medium">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["AU-SOL-01-YG-L", "6", "0", "0", "£72.00"],
                    ["AU-SOL-01-YG-O", "4", "0", "0", "£72.00"],
                  ].map((row) => (
                    <tr
                      key={row[0]}
                      className="border-b border-[#e5e3dd] last:border-0"
                    >
                      {row.map((cell) => (
                        <td
                          key={cell}
                          className="px-2 py-3 text-[#73776c] first:font-medium first:text-[#363b32]"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Field
              label="Delivery reference"
              value="Add supplier delivery note"
              wide
            />
            <div className="mt-3 rounded bg-[#f4ecd7] px-3 py-3 text-[9px] text-[#765b2c]">
              <strong>Nothing to receive yet</strong>
              <br />
              <span>Enter at least one received unit to enable posting.</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
                Save receiving draft
              </button>
              <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
                Record discrepancy
              </button>
            </div>
          </Box>
          <Box title="Reorder rules & supplier record">
            <div className="mt-4 grid gap-3">
              <Field
                label="London low-stock threshold · Sol variants"
                value="3 available units"
              />
              <Field
                label="Bath low-stock threshold · Sol variants"
                value="1 available unit"
              />
              <Field label="Preferred supplier" value="North Studio Metals⌄" />
            </div>
            <dl className="mt-4 space-y-4 text-[10px]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#85887f]">Contact</dt>
                <dd>orders@northstudio.example</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#85887f]">Lead time</dt>
                <dd>14 days</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#85887f]">Terms</dt>
                <dd>Net 30 · GBP</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#85887f]">Open PO value</dt>
                <dd>£720.00 excl. VAT</dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              <button className="rounded bg-[#536044] px-3 py-2 text-[9px] font-medium text-white">
                Save reorder rules
              </button>
              <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
                Edit supplier
              </button>
            </div>
          </Box>
        </div>
        <footer className="mt-5 border-t border-[#e5e3dd] pt-4 text-[9px] text-[#85887f]">
          Illustrative operations only · GBP £ · Europe/London · 31 Oct 2026
        </footer>
      </main>
    </Shell>
  );
}
