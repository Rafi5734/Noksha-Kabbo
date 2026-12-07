import type { Metadata } from "next";
import { CustomerDetail } from "@/components/admin/customers-service-panel";

export const metadata: Metadata = { title: "Customer details | Aurel", robots: { index: false, follow: false } };
export const instant = false;

export default async function CustomerPage({ params }: { params: Promise<{ id: string }> }) {
  await params;
  return <CustomerDetail />;
}
