import type { Metadata } from "next";
import ContactPage from "@/components/contact/contact-page";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Contact Aurel | Jewellery customer care",
  description: "Contact Aurel customer care for jewellery sizing, order support, delivery, returns, and care advice.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Aurel | Jewellery customer care",
    description: "Get help with jewellery sizing, orders, delivery, returns, and care advice.",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <NavbarCategorySection />
      <ContactPage />
      <Footer />
    </>
  );
}
