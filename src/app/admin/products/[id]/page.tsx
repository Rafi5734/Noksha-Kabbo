import type { Metadata } from "next";
import { ProductEditor } from "@/components/admin/product-variants-panel";

export const metadata: Metadata = { title: "Edit product | Aurel", robots: { index: false, follow: false } };
export const instant = false;

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductEditor productId={id} />;
}
