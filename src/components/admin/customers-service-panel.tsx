"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Bell, Menu, Search, UserPlus } from "lucide-react";
import { Sidebar } from "@/components/admin/admin-panel";

const customers = [
  [
    "Maya Ellis",
    "maya.ellis@example.com",
    "3",
    "£765.00",
    "31 Oct · AU-1048",
    true,
  ],
  [
    "Oliver Reed",
    "oliver.reed@example.com",
    "1",
    "£240.00",
    "31 Oct · AU-1047",
    false,
  ],
  [
    "Amara Cole",
    "amara.cole@example.com",
    "2",
    "£285.00",
    "30 Oct · AU-1046",
    false,
  ],
  [
    "Isla Hart",
    "isla.hart@example.com",
    "0 paid",
    "£0.00",
    "30 Oct · AU-1045",
    false,
  ],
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
        <span>Customers &amp; service</span>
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
        activeLabel="Customers & service"
      />
      <div className="min-w-0 flex-1">
        <Header onMenu={() => setOpen(true)} />
        {children}
      </div>
    </div>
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
      <p className="mt-1 whitespace-pre-line text-[10px] leading-5 text-[#363b32]">
        {value}
      </p>
    </div>
  );
}
function Status({
  children,
  amber = false,
}: {
  children: React.ReactNode;
  amber?: boolean;
}) {
  return (
    <span
      className={`rounded-full px-2 py-1 text-[9px] ${amber ? "bg-[#f4ecd7] text-[#765b2c]" : "bg-[#e8ebde] text-[#526044]"}`}
    >
      {children}
    </span>
  );
}

export function CustomerDirectory() {
  return (
    <Shell>
      <main className="mx-auto max-w-[1320px] px-4 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#7b806f]">
              Atelier operations
            </p>
            <h1 className="mt-3 font-serif text-[34px] leading-none sm:text-[40px]">
              Customers &amp; service
            </h1>
            <p className="mt-3 text-[11px] text-[#777b71]">
              Personal attention, with the history and handover details close at
              hand.
            </p>
          </div>
          <button className="inline-flex w-fit items-center gap-2 rounded bg-[#536044] px-4 py-3 text-[10px] font-medium text-white">
            <UserPlus size={14} />
            Add customer
          </button>
        </div>
        <section className="mt-7 rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
          <div>
            <h2 className="font-serif text-[23px]">Customer directory</h2>
            <p className="mt-2 text-[9px] text-[#85887f]">
              84 sample customers · search by name, email or order
            </p>
          </div>
          <label className="mt-5 flex items-center gap-2 rounded border border-[#dedcd4] bg-[#faf9f5] px-3 py-2.5 text-[10px] text-[#85887f]">
            <Search size={14} />
            <span className="sr-only">Search customers</span>
            <input
              placeholder="Search customers"
              className="w-full bg-transparent outline-none placeholder:text-[#85887f]"
            />
          </label>
          <div className="mt-3 flex gap-1 overflow-x-auto text-[10px]">
            <button className="shrink-0 rounded bg-[#e8ebde] px-3 py-2.5 font-medium text-[#526044]">
              All customers
            </button>
            <button className="shrink-0 rounded px-3 py-2.5 text-[#777b71]">
              Returning
            </button>
            <button className="shrink-0 rounded px-3 py-2.5 text-[#777b71]">
              Email subscribers
            </button>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-[10px]">
              <thead className="bg-[#f8f7f2] text-[9px] text-[#73776c]">
                <tr>
                  {[
                    "Customer",
                    "Email",
                    "Orders",
                    "Total paid",
                    "Last order",
                  ].map((header) => (
                    <th key={header} className="px-2 py-3 font-medium">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {customers.map((row) => (
                  <tr
                    key={row[0] as string}
                    className="border-b border-[#e5e3dd] last:border-0 hover:bg-[#fbfaf7]"
                  >
                    <td className="px-2 py-3.5 font-medium text-[#363b32]">
                      <Link
                        href="/admin/customers/maya-ellis"
                        className="hover:text-[#526044]"
                      >
                        {row[0]}
                        {row[5] && (
                          <span className="text-[#777b71]"> · selected</span>
                        )}
                      </Link>
                    </td>
                    <td className="px-2 py-3.5 text-[#73776c]">{row[1]}</td>
                    <td className="px-2 py-3.5 text-[#73776c]">{row[2]}</td>
                    <td className="px-2 py-3.5 text-[#73776c]">{row[3]}</td>
                    <td className="px-2 py-3.5 text-[#73776c]">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Export directory
            </button>
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Manage segments
            </button>
          </div>
        </section>
      </main>
    </Shell>
  );
}

function ProfileCard() {
  return (
    <Box title="Profile & preferences">
      <p className="mt-2 text-[9px] text-[#85887f]">
        Customer CU-0148 · joined 12 September 2026
      </p>
      <dl className="mt-4 space-y-4 border-b border-[#e5e3dd] pb-4 text-[10px]">
        <div className="flex justify-between gap-4">
          <dt className="text-[#85887f]">Email</dt>
          <dd>maya.ellis@example.com</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#85887f]">Phone</dt>
          <dd>+44 7700 900148</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#85887f]">Preferred ring size</dt>
          <dd>M · customer supplied</dd>
        </div>
      </dl>
      <div className="mt-3 grid gap-3">
        <Field
          label="Marketing email consent"
          value="Subscribed · online checkout · 12 Sep 2026"
        />
        <Field
          label="SMS marketing consent"
          value="Not opted in\nService replies and order updates are separate from marketing."
        />
        <Field
          label="Staff notes · private"
          value="Prefers handwritten gift notes. Confirm size before any made-to-order work."
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="rounded bg-[#536044] px-3 py-2 text-[9px] font-medium text-white">
          Save profile
        </button>
        <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
          Manage customer data
        </button>
      </div>
    </Box>
  );
}
function PurchaseHistory() {
  return (
    <Box title="Purchase history">
      <p className="mt-2 text-[9px] text-[#85887f]">
        3 paid orders · £765 total paid · £180 return under review
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[500px] text-left text-[9px]">
          <thead className="bg-[#f8f7f2] text-[#73776c]">
            <tr>
              {["Order", "Items", "Paid", "State"].map((header) => (
                <th key={header} className="px-2 py-3 font-medium">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              [
                "AU-1048 · 31 Oct",
                "Sol YG / M + Tide",
                "£345.00",
                "Unfulfilled",
              ],
              ["AU-1032 · 10 Oct", "Sol YG / N", "£180.00", "Return requested"],
              ["AU-1001 · 12 Sep", "Lune YG / pair", "£240.00", "Delivered"],
            ].map((row) => (
              <tr
                key={row[0]}
                className="border-b border-[#e5e3dd] last:border-0"
              >
                {row.map((cell, index) => (
                  <td
                    key={`${cell}-${index}`}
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
      <p className="mt-3 text-[9px] text-[#85887f]">
        Pending returns do not reduce total paid until a refund is approved and
        posted.
      </p>
      <button className="mt-4 rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
        Open latest order
      </button>
    </Box>
  );
}
function Conversation() {
  return (
    <Box title="Service conversation" className="mt-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="text-[9px] text-[#85887f]">
          SC-068 · Maya Ellis · Gift note for AU-1048
        </p>
        <button className="text-[9px] text-[#526044]">Assign: Eleanor⌄</button>
      </div>
      <div className="mt-3">
        <Status amber>Open · reply due today</Status>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="space-y-3 text-[10px]">
          <div className="rounded bg-[#f8f7f2] p-3">
            <p className="text-[9px] text-[#85887f]">
              Maya · 31 Oct, 09:26 · Email
            </p>
            <p className="mt-2">
              Could you include my note with the necklace? It’s a gift, so
              please leave the prices out of the box.
            </p>
          </div>
          <div className="rounded bg-[#e8ebde] p-3">
            <p className="text-[9px] text-[#68715c]">
              Eleanor · 31 Oct, 09:34 · Email sent
            </p>
            <p className="mt-2">
              Of course, Maya. Your gift message is saved with the order. We’ll
              include a gift receipt without prices.
            </p>
          </div>
          <p className="text-[9px] text-[#85887f]">
            Linked order: AU-1048 · packing not started · no attachments
          </p>
        </div>
        <div className="space-y-3">
          <Field label="Reply to" value="maya.ellis@example.com" />
          <Field
            label="Message"
            value="Your note will be handwritten and tucked into the gift box. We’ll email your tracking link when your pieces leave the atelier."
          />
          <Field label="After sending" value="Resolve conversation⌄" />
          <div className="flex flex-wrap gap-2">
            <button className="rounded bg-[#536044] px-3 py-2 text-[9px] font-medium text-white">
              Send reply
            </button>
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Add internal note
            </button>
          </div>
          <p className="text-[9px] text-[#85887f]">
            Customer replies reopen the conversation. Internal notes are never
            emailed.
          </p>
        </div>
      </div>
    </Box>
  );
}
function Repairs() {
  return (
    <>
      <Box title="Repairs & resizing" className="mt-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="text-[9px] text-[#85887f]">
            Custom service jobs · quotes must be approved before work starts
          </p>
          <button className="text-[9px] text-[#526044]">
            Create service job +
          </button>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-[10px]">
            <thead className="bg-[#f8f7f2] text-[9px] text-[#73776c]">
              <tr>
                {[
                  "Job / customer",
                  "Work",
                  "Quote / approval",
                  "Artisan",
                  "Due / state",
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
                  "RJ-021 · Amara Cole",
                  "Wave Band · M → N",
                  "£35 · approved 29 Oct",
                  "Lewis Grant",
                  "4 Nov · In progress",
                ],
                [
                  "RJ-022 · Nora James",
                  "Tide · clasp repair",
                  "£45 · awaiting approval",
                  "Priya Shah",
                  "6 Nov · Awaiting consent",
                ],
                [
                  "RJ-019 · Theo Bell",
                  "Arc · polish & reshape",
                  "£25 · approved 27 Oct",
                  "Lewis Grant",
                  "31 Oct · Ready for QC",
                ],
              ].map((row) => (
                <tr
                  key={row[0]}
                  className="border-b border-[#e5e3dd] last:border-0"
                >
                  {row.map((cell, index) => (
                    <td
                      key={`${cell}-${index}`}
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
        <Box title="Job RJ-021 · resizing">
          <p className="mt-2 text-[9px] text-[#85887f]">
            Amara Cole · Wave Band · sterling silver
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Field
              label="Work specification"
              value="Resize UK M to N; preserve the sculptural profile. Inspect finish after resizing."
              wide
            />
            <Field label="Assigned artisan" value="Lewis Grant⌄" />
            <Field label="Due date" value="4 Nov 2026" />
            <Field label="Job status" value="In progress⌄" wide />
            <Field
              label="Bench note"
              value="Size measured. Final polish and fit check outstanding."
              wide
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded bg-[#536044] px-3 py-2 text-[9px] font-medium text-white">
              Save job
            </button>
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Print job card
            </button>
          </div>
        </Box>
        <Box title="Quote & customer approval">
          <p className="mt-2 text-[9px] text-[#85887f]">
            Quoted service · incl. VAT
          </p>
          <dl className="mt-4 space-y-4 text-[10px]">
            <div className="flex justify-between">
              <dt className="text-[#85887f]">Quoted service</dt>
              <dd>£35.00</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#85887f]">Included VAT · 20%</dt>
              <dd>£5.83</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#85887f]">Approval</dt>
              <dd>Accepted · 29 Oct, 14:06</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#85887f]">Approval channel</dt>
              <dd>Customer email · recorded</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#85887f]">Service payment</dt>
              <dd>Due on completion</dd>
            </div>
          </dl>
          <div className="mt-4 rounded bg-[#e8ebde] px-3 py-3 text-[9px] text-[#566049]">
            <strong>Scope agreed</strong>
            <br />
            <span>
              Approval covers one size change and a final polish. Any additional
              work requires a revised quote.
            </span>
          </div>
          <div className="mt-4 space-y-3 text-[10px]">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Final size and finish checked
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Customer collection / delivery arranged
            </label>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Request quality check
            </button>
            <button className="rounded border border-[#c97063] px-3 py-2 text-[9px] text-[#a25349]">
              Cancel job
            </button>
          </div>
        </Box>
      </div>
    </>
  );
}

export function CustomerDetail() {
  return (
    <Shell>
      <main className="mx-auto max-w-[1320px] px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
        <Link
          href="/admin/customers"
          className="inline-flex items-center gap-2 text-[10px] text-[#68715c]"
        >
          <ArrowLeft size={14} />
          Back to customer directory
        </Link>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-[32px] leading-none sm:text-[38px]">
              Maya Ellis
            </h1>
            <p className="mt-3 text-[9px] text-[#85887f]">
              Customer CU-0148 · joined 12 September 2026
            </p>
          </div>
          <Status>Returning</Status>
        </div>
        <section className="mt-5 grid gap-4 xl:grid-cols-2">
          <ProfileCard />
          <PurchaseHistory />
        </section>
        <Conversation />
        <Repairs />
        <footer className="mt-5 border-t border-[#e5e3dd] pt-4 text-[9px] text-[#85887f]">
          Illustrative operations only · GBP £ · Europe/London · 31 Oct 2026
        </footer>
      </main>
    </Shell>
  );
}
