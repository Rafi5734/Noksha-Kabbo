import type { Metadata } from "next";
import StorefrontMarketingPanel from "@/components/admin/storefront-marketing-panel";

export const metadata: Metadata = { title: "Storefront & marketing | Aurel", robots: { index: false, follow: false } };

export default function MarketingPage() { return <StorefrontMarketingPanel />; }
