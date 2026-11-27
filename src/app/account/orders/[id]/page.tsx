import type { Metadata } from "next";
import OrderTrackingPage from "@/components/account/order-tracking-page";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Order details & tracking | Noksha Kabbo",
  description: "View your Noksha Kabbo order status, delivery details, and tracking updates.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <NavbarCategorySection />
      <OrderTrackingPage />
      <Footer />
    </>
  );
}
