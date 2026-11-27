import type { Metadata } from "next";
import ReturnsPage from "@/components/account/returns-page";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Return or exchange | Noksha Kabbo",
  description: "Request a return or exchange for your Noksha Kabbo order.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <NavbarCategorySection />
      <ReturnsPage />
      <Footer />
    </>
  );
}
