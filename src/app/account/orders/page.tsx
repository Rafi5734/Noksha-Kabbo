import type { Metadata } from "next";
import MyOrdersPage from "@/components/account/my-orders-page";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "My orders | Noksha Kabbo",
  description: "View your Noksha Kabbo order history and delivery updates.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <NavbarCategorySection />
      <MyOrdersPage />
      <Footer />
    </>
  );
}
