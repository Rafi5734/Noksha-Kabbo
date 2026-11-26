import type { Metadata } from "next";
import { ResetPasswordPage } from "@/components/account/account-page";

export const metadata: Metadata = { title: "Reset password | Noksha Kabbo", description: "Request a secure password reset link for your Noksha Kabbo account.", robots: { index: false, follow: false } };

export default function Page() { return <ResetPasswordPage />; }
