"use client";

import { useState } from "react";
import { BarChart3, Bell, Menu, Download } from "lucide-react";
import { Sidebar } from "@/components/admin/admin-panel";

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
        <span>Finance &amp; reports</span>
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
        activeLabel="Finance & reports"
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
    <article className="min-w-0 rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
      <p className="text-[9px] text-[#85887f]">{label}</p>
      <p className="mt-3 font-serif text-[27px] leading-none">{value}</p>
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
      className={`min-w-0 rounded border border-[#dfddd5] bg-white p-4 sm:p-5 ${className}`}
    >
      <h2 className="font-serif text-[22px]">{title}</h2>
      {children}
    </section>
  );
}
function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[600px] text-left text-[9px]">
        <thead className="bg-[#f8f7f2] text-[#73776c]">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-2 py-3 font-medium">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row[0]}
              className="border-b border-[#e5e3dd] last:border-0"
            >
              {row.map((cell, index) => (
                <td
                  key={`${cell}-${index}`}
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
  );
}
function Bridge() {
  const rows = [
    ["Gross revenue · incl. VAT", "£18,600.00"],
    ["Refunds · incl. VAT", "−£360.00"],
    ["Net receipts · incl. VAT", "£18,240.00"],
    ["Output VAT after refunds", "−£3,040.00"],
    ["Net sales · excl. VAT", "£15,200.00"],
    ["Cost of goods sold", "−£6,384.00"],
    ["Gross profit", "£8,816.00"],
    ["Operating expenses", "−£2,400.00"],
    ["Payment processing fees", "−£360.00"],
    ["Operating profit · before tax", "£6,056.00"],
  ];
  return (
    <Box title="Profit bridge">
      <p className="mt-2 text-[9px] text-[#85887f]">
        GBP · October · excludes gift-card issues and custom service jobs
      </p>
      <dl className="mt-5 space-y-4 text-[10px]">
        {rows.map((row, index) => (
          <div
            key={row[0]}
            className={`flex justify-between gap-4 ${[2, 4, 6, 9].includes(index) ? "border-t border-[#e5e3dd] pt-4 font-medium" : ""}`}
          >
            <dt className={index === 9 ? "text-[#536044]" : "text-[#85887f]"}>
              {row[0]}
            </dt>
            <dd>{row[1]}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-[9px] text-[#85887f]">
        Gross revenue = £18,520 jewellery + £80 delivery. Gift-card redemption
        £35 is included in revenue, not new card cash.
      </p>
    </Box>
  );
}
function SalesChart() {
  return (
    <Box title="Sales are not profit">
      <p className="mt-2 text-[9px] text-[#85887f]">
        Net sales vs operating profit · October 2026
      </p>
      <div className="mt-5 flex h-[170px] items-end gap-3 border-b border-[#dddcd4] px-2 sm:gap-8">
        <div className="flex flex-1 items-end gap-1">
          <div className="h-[56%] flex-1 bg-[#536044]" />
          <div className="h-[23%] w-1/2 bg-[#b99a5b]" />
        </div>
        <div className="flex flex-1 items-end gap-1">
          <div className="h-[63%] flex-1 bg-[#536044]" />
          <div className="h-[29%] w-1/2 bg-[#b99a5b]" />
        </div>
        <div className="flex flex-1 items-end gap-1">
          <div className="h-[72%] flex-1 bg-[#536044]" />
          <div className="h-[36%] w-1/2 bg-[#b99a5b]" />
        </div>
        <div className="flex flex-1 items-end gap-1">
          <div className="h-[91%] flex-1 bg-[#536044]" />
          <div className="h-[43%] w-1/2 bg-[#b99a5b]" />
        </div>
      </div>
      <div className="mt-2 flex justify-between px-2 text-[9px] text-[#85887f]">
        <span>1–7 Oct</span>
        <span>8–14 Oct</span>
        <span>15–21 Oct</span>
        <span>22–31 Oct</span>
      </div>
      <p className="mt-3 text-[9px] text-[#85887f]">
        ● Olive: net sales £15,200　● Gold: operating profit £6,056
      </p>
      <p className="mt-3 text-[9px] text-[#85887f]">
        Weekly operating profit: £1,100 · £1,350 · £1,550 · £2,056.
      </p>
    </Box>
  );
}
function Payments() {
  return (
    <Box title="Payments & refunds">
      <div className="flex justify-between">
        <p className="mt-2 text-[9px] text-[#85887f]">
          Transaction records · amounts include VAT
        </p>
        <button className="text-[9px] text-[#526044]">Full ledger →</button>
      </div>
      <Table
        headers={["Reference", "Order", "Method", "Amount", "State"]}
        rows={[
          ["TX-1048 · 31 Oct", "AU-1048", "Visa ·4242", "+£345.00", "Captured"],
          ["TX-1047 · 31 Oct", "AU-1047", "Apple Pay", "+£240.00", "Captured"],
          [
            "TX-1046 · 30 Oct",
            "AU-1046",
            "Mastercard ·5510",
            "+£130.00",
            "Captured",
          ],
          [
            "RF-012 · 25 Oct",
            "AU-1020",
            "Original card",
            "−£180.00",
            "Refunded",
          ],
          [
            "RF-011 · 18 Oct",
            "AU-1016",
            "Original card",
            "−£180.00",
            "Refunded",
          ],
        ]}
      />
      <div className="mt-4 rounded bg-[#e8ebde] px-3 py-3 text-[9px] text-[#566049]">
        <strong>Pending refunds are not posted</strong>
        <br />
        RMA-014 / AU-1032 (£180) is awaiting approval and is excluded from the
        £360 refunded this month.
      </div>
    </Box>
  );
}
function Payouts() {
  return (
    <Box title="Payout reconciliation">
      <div className="flex justify-between">
        <p className="mt-2 text-[9px] text-[#85887f]">
          Jewellery order card settlements only · £35 gift-card tender
          reconciled separately
        </p>
        <button className="text-[9px] text-[#526044]">
          Match bank entry +
        </button>
      </div>
      <Table
        headers={[
          "Payout",
          "Captured",
          "Refunds",
          "Fees",
          "Net payout",
          "Bank match",
        ]}
        rows={[
          [
            "PAY-031 · 17 Oct",
            "£9,360.00",
            "−£180.00",
            "−£180.00",
            "£9,000.00",
            "Matched · paid",
          ],
          [
            "PAY-032 · 3 Nov",
            "£9,205.00",
            "−£180.00",
            "−£180.00",
            "£8,845.00",
            "Pending settlement",
          ],
        ]}
      />
      <div className="mt-4 grid gap-3 border-t border-[#e5e3dd] pt-4 text-[10px] sm:grid-cols-3">
        <p>
          Card captured <strong className="float-right">£18,565.00</strong>
        </p>
        <p>
          Refunds / fees <strong className="float-right">£360 / £360</strong>
        </p>
        <p>
          Net settlement <strong className="float-right">£17,845.00</strong>
        </p>
      </div>
      <p className="mt-4 text-[9px] text-[#85887f]">
        Card tender £18,565 + gift-card redemption £35 = £18,600 gross revenue.
      </p>
    </Box>
  );
}
function VatExpenses() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Box title="VAT working">
        <p className="mt-2 text-[9px] text-[#85887f]">
          Draft · UK standard rate 20% · review before filing
        </p>
        <dl className="mt-5 space-y-4 text-[10px]">
          <div className="flex justify-between">
            <dt className="text-[#85887f]">Output VAT on sales</dt>
            <dd>£3,100.00</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#85887f]">VAT reversed on refunds</dt>
            <dd>−£60.00</dd>
          </div>
          <div className="flex justify-between border-b border-[#e5e3dd] pb-4 font-medium">
            <dt>Net output VAT</dt>
            <dd>£3,040.00</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#85887f]">Input VAT · stock purchases</dt>
            <dd>£1,276.80</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#85887f]">Input VAT · expenses</dt>
            <dd>£480.00</dd>
          </div>
          <div className="flex justify-between border-b border-[#e5e3dd] pb-4 font-medium">
            <dt>Total recorded input VAT</dt>
            <dd>£1,756.80</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#85887f]">Draft VAT payable</dt>
            <dd>£1,283.20</dd>
          </div>
        </dl>
        <div className="mt-4 rounded bg-[#e8ebde] px-3 py-3 text-[9px] text-[#566049]">
          <strong>For accounting review</strong>
          <br />
          Based on recorded sample invoices. Confirm eligibility, tax period and
          adjustments with your accountant before submitting.
        </div>
        <button className="mt-4 rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
          Export VAT worksheet
        </button>
      </Box>
      <Box title="Expenses">
        <p className="mt-2 text-[9px] text-[#85887f]">
          October · net amounts · separate from stock costs
        </p>
        <Table
          headers={["Expense", "Net", "VAT", "State"]}
          rows={[
            ["Atelier rent", "£1,200", "£240", "Paid"],
            ["Packaging", "£400", "£80", "Paid"],
            ["Software", "£300", "£60", "Paid"],
            ["Marketing", "£500", "£100", "Paid"],
          ]}
        />
        <p className="mt-4 flex justify-between text-[10px] text-[#85887f]">
          Total expenses / VAT{" "}
          <strong className="text-[#30352c]">£2,400 / £480</strong>
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="rounded bg-[#536044] px-3 py-2 text-[9px] font-medium text-white">
            Add expense
          </button>
          <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
            Upload invoice
          </button>
        </div>
      </Box>
    </div>
  );
}
function Analytics() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Box title="Category performance">
        <p className="mt-2 text-[9px] text-[#85887f]">
          Net sales after returns · excluding VAT
        </p>
        <Table
          headers={["Category", "Net sales", "Share"]}
          rows={[
            ["Rings · Sol + Wave", "£5,812.50", "38.24%"],
            ["Earrings · Lune", "£4,800.00", "31.58%"],
            ["Necklaces · Tide", "£2,750.00", "18.09%"],
            ["Cuffs · Arc", "£1,770.83", "11.65%"],
            ["Delivery income", "£66.67", "0.44%"],
          ]}
        />
        <p className="mt-4 flex justify-between text-[10px] text-[#85887f]">
          Total net sales <strong className="text-[#30352c]">£15,200.00</strong>
        </p>
      </Box>
      <Box title="Variant analytics & exports">
        <p className="mt-2 text-[9px] text-[#85887f]">
          Sol yellow gold · gross units sold before 2 returns
        </p>
        <Table
          headers={["Variant", "Units", "Gross product sales"]}
          rows={[
            ["AU-SOL-01-YG-K", "4", "£720"],
            ["AU-SOL-01-YG-L", "6", "£1,080"],
            ["AU-SOL-01-YG-M", "14", "£2,520"],
            ["AU-SOL-01-YG-N", "5", "£900"],
            ["AU-SOL-01-YG-O", "4", "£720"],
          ]}
        />
        <div className="mt-4 rounded border border-[#dedcd4] bg-[#faf9f5] p-3 text-[9px]">
          <p className="text-[#85887f]">Export format</p>
          <p className="mt-1">CSV · UTF-8⌄</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="inline-flex items-center gap-2 rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
            <Download size={13} />
            Export variants
          </button>
          <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
            Export sales &amp; profit
          </button>
          <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
            Export reconciliation
          </button>
        </div>
      </Box>
    </div>
  );
}

export default function FinanceReportsPanel() {
  return (
    <Shell>
      <main className="mx-auto max-w-[1320px] px-4 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#7b806f]">
              Atelier operations
            </p>
            <h1 className="mt-3 font-serif text-[34px] leading-none sm:text-[40px]">
              Finance &amp; reports
            </h1>
            <p className="mt-3 text-[11px] text-[#777b71]">
              From order to payout. Separate sales, cash movement and the cost
              of running the atelier.
            </p>
          </div>
          <button className="inline-flex w-fit items-center gap-2 rounded bg-[#536044] px-4 py-3 text-[10px] font-medium text-white">
            <BarChart3 size={14} />
            Export report pack
          </button>
        </div>
        <div className="mt-6 flex flex-wrap gap-2 text-[10px]">
          <button className="rounded border border-[#dedcd4] bg-white px-3 py-2.5">
            1–31 Oct 2026⌄
          </button>
          <button className="rounded border border-[#dedcd4] bg-white px-3 py-2.5">
            GBP · excluding VAT⌄
          </button>
          <span className="rounded-full bg-[#ecebe3] px-3 py-2.5 text-[#777b71]">
            Sample ledger
          </span>
        </div>
        <section className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Card
            label="Net sales · excl. VAT"
            value="£15,200"
            detail="After £360 gross refunds"
          />
          <Card
            label="Gross profit"
            value="£8,816"
            detail="58.0% gross margin"
          />
          <Card
            label="Operating profit"
            value="£6,056"
            detail="After expenses and fees"
          />
          <Card
            label="Net card settlements"
            value="£17,845"
            detail="£9,000 paid · £8,845 pending"
          />
        </section>
        <section className="mt-4 grid gap-4 xl:grid-cols-[1.05fr_1fr]">
          <SalesChart />
          <Bridge />
        </section>
        <div className="mt-4 grid gap-4">
          <Payments />
          <Payouts />
        </div>
        <VatExpenses />
        <Analytics />
        <footer className="mt-5 border-t border-[#e5e3dd] pt-4 text-[9px] text-[#85887f]">
          Illustrative operations only · GBP £ · Europe/London · 31 Oct 2026
        </footer>
      </main>
    </Shell>
  );
}
