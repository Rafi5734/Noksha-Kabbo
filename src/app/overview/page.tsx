import type { Metadata } from "next";
import { OverviewPage } from "@/components/account/account-page";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Overview | Noksha Kabbo",
  description:
    "View your Noksha Kabbo orders, delivery address, and preferences.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <NavbarCategorySection />
      <OverviewPage />
      <Footer />
    </>
  );
}
