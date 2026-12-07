import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/admin/product-variants-panel";

export const metadata: Metadata = { title: "Products & variants | Aurel", robots: { index: false, follow: false } };

export default function ProductsPage() { return <ProductCatalogue />; }
