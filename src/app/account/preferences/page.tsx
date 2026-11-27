import type { Metadata } from "next";
import PreferencesPage from "@/components/account/preferences-page";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Details & preferences | Noksha Kabbo",
  description: "Manage your Noksha Kabbo personal details, communication preferences, and password.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <NavbarCategorySection />
      <PreferencesPage />
      <Footer />
    </>
  );
}
