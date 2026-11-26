import type { Metadata } from "next";
import PaymentForm from "./payment-form";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Payment | Noksha Kabbo",
  description:
    "Review your Noksha Kabbo order and securely choose your payment method.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PaymentPage() {
  return (
    <>
      <NavbarCategorySection />
      <PaymentForm />
      <Footer />
    </>
  );
}
