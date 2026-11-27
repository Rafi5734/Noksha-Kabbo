import type { Metadata } from "next";
import SizeCareGuidePage from "@/components/guides/size-care-guide-page";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Size & care guide | Aurel jewellery",
  description: "Find your ring size and learn how to care for Aurel gold, vermeil, silver, and pearl jewellery.",
  alternates: { canonical: "/size-care-guide" },
  openGraph: {
    title: "Size & care guide | Aurel jewellery",
    description: "Practical ring sizing, material care, and jewellery storage guidance.",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <NavbarCategorySection />
      <SizeCareGuidePage />
      <Footer />
    </>
  );
}
