import type { Metadata } from "next";
import AddressesPage from "@/components/account/addresses-page";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Addresses | Noksha Kabbo",
  description: "Manage your Noksha Kabbo delivery and billing addresses.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <NavbarCategorySection />
      <AddressesPage />
      <Footer />
    </>
  );
}
