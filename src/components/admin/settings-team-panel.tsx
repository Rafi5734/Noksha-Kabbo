"use client";

import { Bell, Menu, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Sidebar } from "@/components/admin/admin-panel";

type Row = string[];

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
        <span>Settings &amp; team</span>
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
        activeLabel="Settings & team"
      />
      <div className="min-w-0 flex-1">
        <Header onMenu={() => setOpen(true)} />
        {children}
      </div>
    </div>
  );
}

function Button({
  children,
  primary = false,
  danger = false,
}: {
  children: React.ReactNode;
  primary?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      className={`rounded border px-3 py-2 text-[9px] font-medium ${primary ? "border-[#536044] bg-[#536044] text-white" : danger ? "border-[#cf8d81] text-[#a65348]" : "border-[#dedcd4] bg-white"}`}
    >
      {children}
    </button>
  );
}

function Box({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: string;
}) {
  return (
    <section className="min-w-0 rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <h2 className="font-serif text-[21px] sm:text-[22px]">{title}</h2>
        {action && (
          <button className="shrink-0 text-[9px] text-[#536044]">
            {action} →
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  children,
  wide = false,
}: {
  label: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={`rounded border border-[#dedcd4] bg-[#faf9f5] px-3 py-3 ${wide ? "sm:col-span-2" : ""}`}
    >
      <p className="text-[9px] text-[#85887f]">{label}</p>
      <div className="mt-1 text-[10px] leading-4">{children}</div>
    </div>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: Row[] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[620px] text-left text-[9px]">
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
          {rows.map((row, rowIndex) => (
            <tr
              key={`${row[0]}-${rowIndex}`}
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

function BusinessSettings() {
  return (
    <Box title="Business & regional settings">
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Store name" wide>
          AUREL
        </Field>
        <Field label="Business contact email" wide>
          hello@aurel.example
        </Field>
        <Field label="Business address · sample" wide>
          AUREL Atelier
          <br />
          24 Fern Street
          <br />
          London NW1 3FE
          <br />
          United Kingdom
        </Field>
        <Field label="Country">United Kingdom⌄</Field>
        <Field label="Store currency">GBP · British pound £⌄</Field>
        <Field label="Time zone">Europe/London⌄</Field>
        <Field label="Weight unit">Grams · g⌄</Field>
        <Field label="Tax presentation" wide>
          Prices include UK VAT · 20%
          <span className="block text-[9px] text-[#85887f]">
            Confirm your settings before enabling live tax collection.
          </span>
        </Field>
      </div>
      <div className="mt-3">
        <Button primary>Save business details</Button>
      </div>
    </Box>
  );
}

function Payments() {
  return (
    <Box title="Payments & checkout">
      <p className="mt-2 text-[9px] text-[#85887f]">
        Setup status · sample mode only
      </p>
      <dl className="mt-4 space-y-4 text-[10px]">
        <div className="flex justify-between gap-4">
          <dt>Card payment provider</dt>
          <dd className="rounded-full bg-[#e8ebde] px-2 py-1 text-[9px] text-[#536044]">
            Connected · sample
          </dd>
        </div>
        <div className="flex justify-between gap-4 text-[#777b71]">
          <dt>Visa / Mastercard</dt>
          <dd>Enabled</dd>
        </div>
        <div className="flex justify-between gap-4 text-[#777b71]">
          <dt>Apple Pay</dt>
          <dd>Enabled</dd>
        </div>
        <div className="flex justify-between gap-4 text-[#777b71]">
          <dt>Capture method</dt>
          <dd>Automatic on checkout</dd>
        </div>
        <div className="flex justify-between gap-4 text-[#777b71]">
          <dt>Payout destination</dt>
          <dd>GBP bank · •1526</dd>
        </div>
        <div className="flex justify-between gap-4 text-[#777b71]">
          <dt>Payout schedule</dt>
          <dd>Weekly · Tuesday</dd>
        </div>
      </dl>
      <div className="mt-4">
        <Field label="Statement descriptor">AUREL JEWELLERY</Field>
      </div>
      <div className="mt-3 rounded bg-[#f7eed7] px-3 py-3 text-[9px] text-[#765c2b]">
        <strong>Before switching to live</strong>
        <br />
        Complete provider identity checks, confirm bank details and run a test
        payment and refund.
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button>Manage payment connection</Button>
        <Button>Test checkout</Button>
      </div>
    </Box>
  );
}

function ShippingAndReturns() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Box title="Shipping rules">
        <p className="mt-2 text-[9px] text-[#85887f]">
          Domestic delivery · United Kingdom
        </p>
        <Table
          headers={["Service", "Order value", "Rate", "State"]}
          rows={[
            ["UK standard", "Over £150", "£0.00", "Enabled"],
            ["UK standard", "£150 or below", "£5.00", "Enabled"],
          ]}
        />
        <div className="mt-3 grid gap-3">
          <Field label="Dispatch location">London atelier⌄</Field>
          <Field label="Default carrier">Royal Mail⌄</Field>
          <Field label="Dispatch lead time">
            1–2 working days
            <span className="block text-[9px] text-[#85887f]">
              Delivery estimates are calculated separately from dispatch time.
            </span>
          </Field>
        </div>
        <div className="mt-3 rounded bg-[#e8ebde] px-3 py-3 text-[9px] text-[#566049]">
          <strong>International shipping not configured</strong>
          <br />
          International checkout is unavailable until regions, rates and customs
          details have been added.
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button>Edit shipping rule</Button>
          <Button>Add shipping region</Button>
        </div>
      </Box>
      <Box title="Returns & aftercare policy">
        <div className="mt-4 grid gap-3">
          <Field label="Return window">30 days from delivery</Field>
          <Field label="Return condition">
            Unworn pieces in original packaging
          </Field>
          <Field label="Exclusions">
            Personalised goods are excluded from standard returns.
          </Field>
          <Field label="Refund method">
            Original payment method after inspection
          </Field>
          <Field label="Inventory handling">
            Restock only after inspection and approval
          </Field>
        </div>
        <p className="mt-3 text-[9px] text-[#85887f]">
          Repair and resizing requests use a separate service quote. Changes to
          approved work need fresh customer approval.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button primary>Save returns policy</Button>
          <Button>Preview customer policy</Button>
        </div>
      </Box>
    </div>
  );
}

function Notifications() {
  return (
    <Box title="Notifications">
      <p className="mt-2 text-[9px] text-[#85887f]">
        Staff channels only · customer marketing consent is managed separately
      </p>
      <Table
        headers={["Notification", "Channel", "Recipients", "State"]}
        rows={[
          ["New paid order", "Email + in-app", "Owner, fulfilment", "On"],
          [
            "Low stock threshold",
            "Daily email + in-app",
            "Owner, manager",
            "On",
          ],
          ["Return requested", "Email + in-app", "Owner, service", "On"],
          [
            "Daily fulfilment summary",
            "Email · 09:00",
            "Fulfilment team",
            "On",
          ],
          [
            "Security & role changes",
            "Email + in-app",
            "Account owner",
            "Required",
          ],
          ["Marketing performance digest", "Weekly email", "Owner", "Off"],
        ]}
      />
      <div className="mt-3">
        <Button>Edit notification preferences</Button>
      </div>
    </Box>
  );
}

function Access() {
  return (
    <Box title="Staff access & permissions" action="Manage roles">
      <p className="mt-2 text-[9px] text-[#85887f]">
        4 active accounts · invitations do not grant access until accepted
      </p>
      <Table
        headers={["Staff member", "Role", "Scope", "Two-factor", "Status"]}
        rows={[
          [
            "Eleanor Wren",
            "Owner",
            "All settings · refund approval",
            "Enabled",
            "Active",
          ],
          [
            "Priya Shah",
            "Manager",
            "Products, stock, orders, service",
            "Enabled",
            "Active",
          ],
          [
            "Lewis Grant",
            "Fulfilment",
            "Pack, ship, service jobs",
            "Required · not enrolled",
            "Restricted",
          ],
          [
            "Nina Brooks",
            "Finance",
            "Reports + exports, read-only",
            "Enabled",
            "Active",
          ],
        ]}
      />
      <div className="mt-3 rounded bg-[#e8ebde] px-3 py-3 text-[9px] text-[#566049]">
        <strong>Least privilege by default</strong>
        <br />
        Only the owner can approve refunds, manage payment connections or change
        roles.
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button>Edit staff access</Button>
        <Button primary>Require 2FA for all staff</Button>
      </div>
    </Box>
  );
}

function TeamAndSecurity() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Box title="Invite a team member">
        <p className="mt-2 text-[9px] text-[#85887f]">
          Draft invitation · not sent
        </p>
        <div className="mt-4 grid gap-3">
          <Field label="Full name">Mina Patel</Field>
          <Field label="Work email">
            <span className="text-[#a65348]">
              mina@
              <br />
              <span className="text-[9px]">
                Enter a complete email address, for example mina@example.com.
              </span>
            </span>
          </Field>
          <Field label="Role">
            Customer service⌄
            <span className="block text-[9px] text-[#85887f]">
              Can view customers, reply to conversations and prepare return
              reviews.
            </span>
          </Field>
        </div>
        <label className="mt-3 flex items-center gap-1 text-[10px]">
          <input type="checkbox" defaultChecked />
          Require two-factor authentication
        </label>
        <div className="mt-3">
          <Button>Review invitation</Button>
        </div>
        <div className="mt-4 border-t border-[#e5e3dd] pt-3 text-[9px] text-[#85887f]">
          <p className="uppercase tracking-[0.12em]">Pending invitation</p>
          <div className="mt-3 flex justify-between gap-4 text-[10px] text-[#777b71]">
            <span>Sofia Lane · service</span>
            <span>Sent 30 Oct · expires 6 Nov</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button>Resend invitation</Button>
            <Button danger>Revoke invitation</Button>
          </div>
        </div>
      </Box>
      <Box title="Security & account protection">
        <div className="mt-4 space-y-4 text-[10px]">
          <div className="flex justify-between gap-4">
            <span className="text-[#85887f]">Your two-factor status</span>
            <span>Enabled · authenticator app</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#85887f]">Recovery codes</span>
            <span>Generated · 12 Sep</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#85887f]">Staff 2FA enrolment</span>
            <span>3 of 4 complete</span>
          </div>
        </div>
        <div className="mt-4 rounded bg-[#f7eed7] px-3 py-3 text-[9px] text-[#765c2b]">
          <strong>Action required: Lewis Grant</strong>
          <br />
          Access is restricted until two-factor setup is complete.
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button>Send setup reminder</Button>
          <Button>Manage recovery codes</Button>
        </div>
        <div className="mt-4 border-t border-[#e5e3dd] pt-4">
          <Field label="Session expiry">After 30 minutes of inactivity⌄</Field>
          <div className="mt-3">
            <Button>Review active sessions</Button>
          </div>
        </div>
      </Box>
    </div>
  );
}

function Audit() {
  return (
    <Box title="Audit activity" action="Export audit log">
      <p className="mt-2 text-[9px] text-[#85887f]">
        Key operational and access changes · times Europe/London
      </p>
      <Table
        headers={["Time", "Staff", "Activity", "Record"]}
        rows={[
          [
            "31 Oct · 09:12",
            "Eleanor Wren",
            "Saved product description",
            "AU-SOL-01",
          ],
          [
            "31 Oct · 08:45",
            "Eleanor Wren",
            "Required 2FA enrolment",
            "Lewis Grant",
          ],
          ["31 Oct · 08:40", "Priya Shah", "Confirmed dispatch", "AU-1040"],
          [
            "30 Oct · 15:12",
            "Eleanor Wren",
            "Stock adjustment +1",
            "ADJ-033 · Sol / K",
          ],
          [
            "30 Oct · 11:04",
            "Eleanor Wren",
            "Sent service invitation",
            "Sofia Lane",
          ],
        ]}
      />
      <p className="mt-3 text-[9px] text-[#85887f]">
        Account removal and destructive settings changes require owner
        confirmation. Historic orders and audit records remain available.
      </p>
    </Box>
  );
}

export default function SettingsTeamPanel() {
  return (
    <Shell>
      <main className="mx-auto max-w-[1320px] px-4 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#7b806f]">
              Atelier operations
            </p>
            <h1 className="mt-3 font-serif text-[34px] leading-none sm:text-[40px]">
              Settings &amp; team
            </h1>
            <p className="mt-3 text-[11px] text-[#777b71]">
              The foundations of the atelier: business details, store policies
              and carefully scoped access.
            </p>
          </div>
          <Button primary>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={13} />
              Save settings
            </span>
          </Button>
        </div>
        <div className="mt-5 rounded bg-[#e8ebde] px-3 py-3 text-[9px] text-[#566049]">
          <strong>Sample workspace · no live transactions</strong>
          <br />
          These settings demonstrate a UK jewellery business. Payment
          connections, staff accounts and business details are illustrative.
        </div>
        <div className="mt-4 grid gap-4 xl:grid-cols-2">
          <BusinessSettings />
          <Payments />
        </div>
        <div className="mt-4">
          <ShippingAndReturns />
        </div>
        <div className="mt-4 grid gap-4">
          <Notifications />
          <Access />
        </div>
        <div className="mt-4">
          <TeamAndSecurity />
        </div>
        <div className="mt-4">
          <Audit />
        </div>
        <footer className="mt-5 border-t border-[#e5e3dd] pt-4 text-[9px] text-[#85887f]">
          Illustrative operations only · GBP £ · Europe/London · 31 Oct 2026
        </footer>
      </main>
    </Shell>
  );
}
