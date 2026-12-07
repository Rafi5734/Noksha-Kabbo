import type { Metadata } from "next";
import InventoryPurchasingPanel from "@/components/admin/inventory-purchasing-panel";

export const metadata: Metadata = { title: "Inventory & purchasing | Aurel", robots: { index: false, follow: false } };

export default function InventoryPage() { return <InventoryPurchasingPanel />; }
