import type { Metadata } from "next";
import { SignInPage } from "@/components/account/account-page";

export const metadata: Metadata = { title: "Sign in | Noksha Kabbo", description: "Sign in to your Noksha Kabbo account to view favourites and orders.", robots: { index: false, follow: false } };

export default function Page() { return <SignInPage />; }
