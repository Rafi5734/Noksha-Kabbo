import type { Metadata } from "next";
import { CustomerDirectory } from "@/components/admin/customers-service-panel";

export const metadata: Metadata = { title: "Customers & service | Aurel", robots: { index: false, follow: false } };

export default function CustomersPage() { return <CustomerDirectory />; }
