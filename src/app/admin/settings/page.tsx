import type { Metadata } from "next";
import SettingsTeamPanel from "@/components/admin/settings-team-panel";

export const metadata: Metadata = { title: "Settings & team | Aurel" };

export default function SettingsPage() {
  return <SettingsTeamPanel />;
}
