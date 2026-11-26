import type { Metadata } from "next";
import { CreateAccountPage } from "@/components/account/account-page";

export const metadata: Metadata = { title: "Create an account | Noksha Kabbo", description: "Create a Noksha Kabbo account to save pieces and follow orders.", robots: { index: false, follow: false } };

export default function Page() { return <CreateAccountPage />; }
