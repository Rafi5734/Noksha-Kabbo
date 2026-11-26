import type { Metadata } from "next";
import ConfirmationView from "./confirmation-view";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Order confirmed | Noksha Kabbo",
  description: "Your Noksha Kabbo jewellery order is confirmed and on its way.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ConfirmationPage() {
  return (
    <>
      <NavbarCategorySection />
      <ConfirmationView />
      <Footer />
    </>
  );
}
