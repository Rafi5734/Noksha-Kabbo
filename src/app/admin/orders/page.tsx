import type { Metadata } from "next";
import { OrdersQueue } from "@/components/admin/orders-returns-panel";

export const metadata: Metadata = { title: "Orders & returns | Aurel", robots: { index: false, follow: false } };

export default function OrdersPage() { return <OrdersQueue />; }
