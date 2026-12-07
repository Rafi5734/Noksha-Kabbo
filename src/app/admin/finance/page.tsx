import type { Metadata } from "next";
import FinanceReportsPanel from "@/components/admin/finance-reports-panel";

export const metadata: Metadata = { title: "Finance & reports | Aurel", robots: { index: false, follow: false } };

export default function FinancePage() { return <FinanceReportsPanel />; }
