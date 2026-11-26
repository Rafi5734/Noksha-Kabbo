import type { Metadata } from "next";
import CheckoutForm from "./checkout-form";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Contact & delivery | Noksha Kabbo",
  description:
    "Enter your contact and delivery details to complete your Noksha Kabbo jewellery order.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return (
    <>
      <NavbarCategorySection />
      <CheckoutForm />
      <Footer />
    </>
  );
}
