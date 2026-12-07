import type { Metadata } from "next";
import AdminPanel from "@/components/admin/admin-panel";

export const metadata: Metadata = {
  title: "Admin overview | Aurel",
  description: "Aurel atelier operations dashboard.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPanel />;
}
