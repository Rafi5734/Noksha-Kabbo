import type { Metadata } from "next";
import { OrderDetail } from "@/components/admin/orders-returns-panel";

export const metadata: Metadata = { title: "Order details | Aurel", robots: { index: false, follow: false } };
export const instant = false;

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrderDetail orderId={id} />;
}
