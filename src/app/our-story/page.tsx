import type { Metadata } from "next";
import OurStoryPage from "@/components/story/our-story-page";
import NavbarCategorySection from "@/components/shared/navbar-category-section";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Our story | Aurel jewellery",
  description: "Discover Aurel’s point of view on everyday jewellery, considered design, honest materials, and lasting pieces.",
  alternates: { canonical: "/our-story" },
  openGraph: {
    title: "Our story | Aurel jewellery",
    description: "Jewellery designed with intention and made for the everyday.",
    type: "website",
    images: [{ url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1800&q=85", alt: "A woman wearing a gold ring and everyday jewellery" }],
  },
};

export default function Page() {
  return (
    <>
      <NavbarCategorySection />
      <OurStoryPage />
      <Footer />
    </>
  );
}
