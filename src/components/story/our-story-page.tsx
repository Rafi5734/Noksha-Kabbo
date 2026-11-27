import Image from "next/image";
import Link from "next/link";

const heroImage = "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1800&q=85";
const workshopImage = "https://images.unsplash.com/photo-1697713465161-d872b22723a2?q=80&w=1400&auto=format&fit=crop";

export default function OurStoryPage() {
  return (
    <main className="bg-[#FAF8F5] text-[#1C1B19]">
      <section aria-labelledby="story-hero-heading" className="border-b border-[#E5DFD6]">
        <div className="mx-auto max-w-[1160px] px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:px-14 lg:pb-20 lg:pt-20">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#7D8870]">The Aurel point of view</p>
          <h1 id="story-hero-heading" className="mt-6 max-w-3xl font-serif text-[48px] font-normal leading-[0.98] tracking-[-0.03em] sm:text-[68px] lg:text-[78px]">Less occasion.<br />More everyday.</h1>
          <p className="mt-7 max-w-2xl text-[13px] leading-6 text-[#3E3B37] sm:text-[15px]">Jewellery doesn’t need a reason. Sometimes, the everyday is reason enough.</p>
        </div>
        <div className="relative aspect-[16/8] min-h-[330px] w-full overflow-hidden bg-[#EAE4DC] sm:min-h-[460px] lg:aspect-[16/7]">
          <Image src={heroImage} alt="A woman wearing a gold ring and everyday jewellery" fill priority sizes="100vw" className="object-cover object-center" />
        </div>
      </section>

      <section aria-labelledby="story-introduction-heading" className="border-b border-[#E5DFD6]">
        <div className="mx-auto grid max-w-[1160px] gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-24 lg:px-14 lg:py-24">
          <h2 id="story-introduction-heading" className="max-w-md font-serif text-[35px] font-normal leading-[1.08] sm:text-[44px]">Small rituals.<br />Lasting pieces.</h2>
          <div className="max-w-xl text-[13px] leading-6 text-[#3E3B37] sm:text-[14px]">
            <p>Aurel is an imagined jewellery house built around a simple idea: the pieces we wear most are the ones that feel most like us.</p>
            <p className="mt-6">Our conceptual collection pairs softened geometry with familiar forms — a signet, a hoop, a fine chain — made relevant through proportion and touch. Nothing too precious to become part of your day.</p>
            <p className="mt-7 text-[11px] leading-5 text-[#7D7870]">This is a concept brand and illustrative catalogue. The people, workshop imagery and product stories are created for this design.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="craft-heading">
        <div className="mx-auto grid max-w-[1160px] items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:px-14 lg:py-24">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE4DC]">
            <Image src={workshopImage} alt="Jeweller shaping a piece by hand at a workshop bench" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#7D8870]">A considered beginning</p>
            <h2 id="craft-heading" className="mt-5 font-serif text-[35px] font-normal leading-[1.08] sm:text-[46px]">The details make the difference.</h2>
            <p className="mt-6 text-[13px] leading-6 text-[#3E3B37] sm:text-[14px]">In our imagined design process, every piece begins with a sketch, then a model to test how it feels against the skin. Edges are softened. Clasps are considered. Everyday wear shapes every decision.</p>
            <div className="mt-8 border-t border-[#E5DFD6] pt-6">
              <h3 className="text-[14px] font-semibold">Materials, clearly explained.</h3>
              <p className="mt-3 text-[12px] leading-5 text-[#5C5852]">Our concept range includes 14k solid gold, sterling silver and gold vermeil. Each product lists its material, dimensions and care guidance. No certifications or sourcing claims are implied.</p>
              <h3 className="mt-7 text-[14px] font-semibold">A more honest conversation.</h3>
              <p className="mt-3 text-[12px] leading-5 text-[#5C5852]">We believe provenance should be specific, not decorative. A real launch would publish supplier information and evidence before making sustainability claims.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="story-cta-heading" className="border-t border-[#E5DFD6]">
        <div className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 sm:py-20 lg:px-14 lg:py-24">
          <h2 id="story-cta-heading" className="font-serif text-[35px] font-normal leading-tight sm:text-[48px]">Find the piece that feels like you.</h2>
          <p className="mt-5 text-[13px] text-[#3E3B37]">Start with a daily signature. Keep it close.</p>
          <Link href="/shop" className="mt-7 flex w-full items-center justify-center bg-[#4A543E] px-6 py-3.5 text-[12px] font-medium text-[#FAF8F5] transition-colors hover:bg-[#3B4431] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Explore the collection</Link>
        </div>
      </section>
    </main>
  );
}
