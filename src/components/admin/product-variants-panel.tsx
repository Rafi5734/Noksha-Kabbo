"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Bell,
  ChevronRight,
  Menu,
  Plus,
  Search,
} from "lucide-react";
import { MOCK_PRODUCTS } from "@/app/shop/data/mockProducts";
import { Sidebar } from "@/components/admin/admin-panel";

const products = [
  {
    ...MOCK_PRODUCTS[0],
    code: "AU-SOL-01",
    materialLabel: "Solid 14k yellow gold",
    status: "Published",
    selected: true,
  },
  {
    ...MOCK_PRODUCTS[1],
    code: "AU-LUN-01",
    materialLabel: "14k yellow gold",
    status: "Published",
    selected: false,
  },
  {
    ...MOCK_PRODUCTS[4],
    code: "AU-TID-01",
    materialLabel: "Gold vermeil",
    status: "Published",
    selected: false,
  },
  {
    ...MOCK_PRODUCTS[5],
    code: "AU-ARC-01",
    materialLabel: "Sterling silver",
    status: "Published",
    selected: false,
  },
  {
    ...MOCK_PRODUCTS[7],
    code: "AU-WAV-01",
    materialLabel: "Sterling silver",
    status: "Draft",
    selected: false,
  },
];

function AdminHeader({ onMenu }: { onMenu: () => void }) {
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
        <span>Products &amp; variants</span>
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
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#30352c] lg:flex">
      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeLabel="Products & variants"
      />
      <div className="min-w-0 flex-1">
        <AdminHeader onMenu={() => setMenuOpen(true)} />
        {children}
      </div>
    </div>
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
      className={`rounded border border-[#dedcd4] bg-[#faf9f5] p-3 ${wide ? "sm:col-span-2" : ""}`}
    >
      <p className="text-[9px] text-[#85887f]">{label}</p>
      <div className="mt-1 text-[10px] leading-5 text-[#363b32]">
        {children}
      </div>
    </div>
  );
}

export function ProductCatalogue() {
  return (
    <Shell>
      <main className="mx-auto max-w-[1320px] px-4 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#7b806f]">
              Atelier operations
            </p>
            <h1 className="mt-3 font-serif text-[34px] leading-none sm:text-[40px]">
              Products &amp; variants
            </h1>
            <p className="mt-3 text-[11px] text-[#777b71]">
              Thoughtfully described pieces, precisely managed. Catalogue and
              variant details in one place.
            </p>
          </div>
          <button className="inline-flex w-fit items-center gap-2 rounded bg-[#536044] px-4 py-3 text-[10px] font-medium text-white">
            <Plus size={14} />
            Add product
          </button>
        </div>
        <section className="mt-7 rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-serif text-[23px]">Product catalogue</h2>
              <p className="mt-2 text-[9px] text-[#85887f]">
                5 products · 4 published · 1 draft
              </p>
            </div>
            <button className="text-[9px] text-[#526044]">Import CSV ↗</button>
          </div>
          <label className="mt-5 flex items-center gap-2 rounded border border-[#dedcd4] bg-[#faf9f5] px-3 py-2.5 text-[10px] text-[#85887f]">
            <Search size={14} />
            <span className="sr-only">Search products</span>
            <input
              placeholder="Search product name, SKU or material"
              className="w-full bg-transparent outline-none placeholder:text-[#85887f]"
            />
          </label>
          <div className="mt-3 flex gap-1 overflow-x-auto text-[10px]">
            <button className="shrink-0 rounded bg-[#e8ebde] px-3 py-2.5 font-medium text-[#526044]">
              All products · 5
            </button>
            <button className="shrink-0 rounded px-3 py-2.5 text-[#777b71]">
              Published · 4
            </button>
            <button className="shrink-0 rounded px-3 py-2.5 text-[#777b71]">
              Draft · 1
            </button>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-[10px]">
              <thead className="bg-[#f8f7f2] text-[9px] text-[#73776c]">
                <tr>
                  <th className="px-2 py-3 font-medium">Product</th>
                  <th className="px-2 py-3 font-medium">Material</th>
                  <th className="px-2 py-3 font-medium">Code</th>
                  <th className="px-2 py-3 font-medium">Price</th>
                  <th className="px-2 py-3 font-medium">Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="group border-b border-[#e5e3dd] last:border-0 hover:bg-[#fbfaf7]"
                  >
                    <td className="px-2 py-3.5 font-medium text-[#363b32]">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="flex items-center gap-3 hover:text-[#526044]"
                      >
                        <Image
                          src={product.imageSrc}
                          alt=""
                          width={34}
                          height={34}
                          className="h-8 w-8 rounded object-cover"
                        />
                        <span>
                          {product.name}
                          {product.selected && (
                            <span className="ml-1 text-[#777b71]">
                              · selected
                            </span>
                          )}
                        </span>
                      </Link>
                    </td>
                    <td className="px-2 py-3.5 text-[#73776c]">
                      {product.materialLabel}
                    </td>
                    <td className="px-2 py-3.5 text-[#73776c]">
                      {product.code}
                    </td>
                    <td className="px-2 py-3.5 text-[#73776c]">
                      £{product.price}
                    </td>
                    <td className="px-2 py-3.5 text-[#73776c]">
                      <span
                        className={`rounded-full px-2 py-1 text-[9px] ${product.status === "Draft" ? "bg-[#f1ece2] text-[#8a7046]" : "bg-[#e8ebde] text-[#526044]"}`}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td className="px-2 py-3.5 text-right">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="text-[#526044] opacity-0 group-hover:opacity-100"
                      >
                        Open <ChevronRight size={13} className="inline" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Filter by category⌄
            </button>
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Select products
            </button>
          </div>
        </section>
      </main>
    </Shell>
  );
}

const variantRows = [
  ["AU-SOL-01-YG-K", "14k yellow gold", "K", "£180.00", "4 / 3", "Online"],
  ["AU-SOL-01-YG-L", "14k yellow gold", "L", "£180.00", "2 / 1", "Online"],
  ["AU-SOL-01-YG-M", "14k yellow gold", "M", "£180.00", "10 / 8", "Online"],
  ["AU-SOL-01-YG-N", "14k yellow gold", "N", "£180.00", "4 / 4", "Online"],
  ["AU-SOL-01-YG-O", "14k yellow gold", "O", "£180.00", "1 / 1", "Online"],
  ["AU-SOL-01-WG-K", "White gold", "K", "£180.00", "0 / 0", "Unavailable"],
  ["AU-SOL-01-WG-L", "White gold", "L", "£180.00", "0 / 0", "Unavailable"],
  ["AU-SOL-01-WG-M", "White gold", "M", "£180.00", "0 / 0", "Unavailable"],
];
function VariantTable() {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[700px] text-left text-[9px]">
        <thead className="bg-[#f8f7f2] text-[#73776c]">
          <tr>
            {[
              "Unique SKU",
              "Metal",
              "UK size",
              "Price incl. VAT",
              "On hand / available",
              "Availability",
            ].map((header) => (
              <th key={header} className="px-2 py-3 font-medium">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {variantRows.map((row) => (
            <tr
              key={row[0]}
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
  );
}

export function ProductEditor({ productId }: { productId: string }) {
  const product = products.find((item) => item.id === productId) ?? products[0];
  return (
    <Shell>
      <main className="mx-auto max-w-[1320px] px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 text-[10px] text-[#68715c]"
        >
          <ArrowLeft size={14} />
          Back to product catalogue
        </Link>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-[32px] leading-none sm:text-[38px]">
              {product.name}
            </h1>
            <p className="mt-3 text-[9px] text-[#85887f]">
              Product code AU-SOL-01 · last saved 31 Oct, 09:12
            </p>
          </div>
          <span className="rounded-full bg-[#e8ebde] px-2 py-1 text-[9px] text-[#526044]">
            Published
          </span>
        </div>
        <section className="mt-5 grid gap-4 xl:grid-cols-2">
          <div className="rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
            <h2 className="font-serif text-[22px]">Story &amp; imagery</h2>
            <p className="mt-2 text-[9px] text-[#85887f]">
              Primary image + on-body image · drag to reorder on desktop
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Image
                src={product.imageSrc}
                alt={product.name}
                width={500}
                height={500}
                className="aspect-square w-full rounded object-cover"
              />
              <Image
                src={MOCK_PRODUCTS[2].imageSrc}
                alt="Aurel jewellery editorial"
                width={500}
                height={500}
                className="aspect-square w-full rounded object-cover"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
                Upload images
              </button>
              <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
                Edit alt text
              </button>
            </div>
            <div className="mt-3 space-y-3">
              <Field label="Product title">{product.name}</Field>
              <Field label="Description" wide>
                A modern heirloom in the making. A softly sculpted oval and a
                smooth, substantial feel — your everyday signature.
              </Field>
              <Field label="Care instructions" wide>
                Clean gently with warm soapy water. Dry with a soft cloth.
                Remove before swimming or exercise; store separately.
              </Field>
            </div>
          </div>
          <div className="rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
            <h2 className="font-serif text-[22px]">Details &amp; commerce</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Category">Rings⌄</Field>
              <Field label="Collection">The Sol edit⌄</Field>
              <Field label="Material" wide>
                {product.materialLabel}
              </Field>
              <Field label="Oval face">9 × 7 mm</Field>
              <Field label="Band width">2 mm</Field>
              <Field label="Approximate weight" wide>
                2.4 g · size M
              </Field>
              <Field label="Price · GBP, incl. VAT">
                £{product.price.toFixed(2)}
              </Field>
              <Field label="Unit cost · excl. VAT">£72.00</Field>
              <Field label="Tax class" wide>
                UK standard VAT · 20%
                <span className="block text-[9px] text-[#85887f]">
                  £150.00 excluding VAT · £30.00 VAT per piece.
                </span>
              </Field>
              <Field label="Publishing" wide>
                Online store · Published
                <span className="block text-[9px] text-[#85887f]">
                  Product appears in Rings and The Sol edit. White-gold variants
                  stay hidden.
                </span>
              </Field>
            </div>
          </div>
        </section>
        <section className="mt-4 rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
          <div>
            <h2 className="font-serif text-[22px]">Colour, metal &amp; size</h2>
            <p className="mt-2 text-[9px] text-[#85887f]">
              Manage option values before editing individual variants.
            </p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Field label="Option: metal / colour">
              14k yellow gold · White gold
              <span className="block text-[9px] text-[#85887f]">
                White gold: unavailable. Do not substitute another material.
              </span>
            </Field>
            <Field label="Option: UK ring size">
              K · L · M · N · O
              <span className="block text-[9px] text-[#85887f]">
                Default selection: M. Every combination has its own SKU.
              </span>
            </Field>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Manage metal values
            </button>
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Manage sizes
            </button>
          </div>
          <div className="my-5 border-t border-[#e5e3dd]" />
          <p className="text-[9px] text-[#85887f]">
            2 metals × 5 UK sizes · 10 unique SKUs · default: yellow gold / M
          </p>
          <VariantTable />
          <div className="mt-4 rounded bg-[#e8ebde] px-3 py-3 text-[9px] text-[#566049]">
            <strong>Availability is separate from stock</strong>
            <br />
            <span className="text-[#707661]">
              White gold is disabled for sale in every size. Continue selling
              when out of stock: Off. Available stock excludes 4 reserved
              yellow-gold units.
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Bulk edit prices
            </button>
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Manage stock
            </button>
            <button className="rounded bg-[#536044] px-4 py-2 text-[9px] font-medium text-white">
              Save product
            </button>
          </div>
        </section>
        <section className="mt-4 rounded border border-[#dfddd5] bg-white p-4 sm:p-5">
          <h2 className="font-serif text-[22px]">
            Search listing &amp; safeguards
          </h2>
          <div className="mt-4 grid gap-3">
            <Field label="Page title">{product.name} | AUREL</Field>
            <Field label="URL handle">/products/{product.id}</Field>
          </div>
          <p className="mt-3 text-[9px] text-[#85887f]">
            All 10 SKUs are unique. Removing an option with existing orders
            archives its variants; order history is retained.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded border border-[#dedcd4] px-3 py-2 text-[9px]">
              Preview storefront
            </button>
            <button className="rounded border border-[#c97063] px-3 py-2 text-[9px] text-[#a25349]">
              Archive product
            </button>
          </div>
        </section>
        <footer className="mt-5 border-t border-[#e5e3dd] pt-4 text-[9px] text-[#85887f]">
          Illustrative operations only · GBP £ · Europe/London · 31 Oct 2026
        </footer>
      </main>
    </Shell>
  );
}
