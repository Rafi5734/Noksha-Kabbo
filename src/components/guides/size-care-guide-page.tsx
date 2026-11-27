import Image from "next/image";
import Link from "next/link";

const ringSizes = [
  ["K", "15.9 mm", "50.0 mm"],
  ["L", "16.3 mm", "51.2 mm"],
  ["M", "16.7 mm", "52.5 mm"],
  ["N", "17.1 mm", "53.8 mm"],
  ["O", "17.5 mm", "55.1 mm"],
];

export default function SizeCareGuidePage() {
  return (
    <main className="bg-[#FAF8F5] text-[#1C1B19]">
      <div className="mx-auto max-w-[1160px] px-5 py-8 sm:px-8 sm:py-12 lg:px-14 lg:py-14">
        <nav aria-label="Breadcrumb" className="text-[10px] text-[#7D7870]"><Link href="/" className="hover:underline">Home</Link> / Size &amp; care guide</nav>
        <header className="mt-4">
          <h1 className="font-serif text-[39px] font-normal leading-tight tracking-[-0.025em] sm:text-[53px]">A good fit. A longer story.</h1>
          <p className="mt-3 text-[13px] text-[#7D7870] sm:text-[14px]">Find your size and keep your pieces looking their best.</p>
          <nav aria-label="Guide sections" className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[11px] text-[#68715C]"><a href="#ring-sizing" className="hover:underline">Ring sizing ↓</a><a href="#materials-care" className="hover:underline">Materials &amp; care ↓</a><a href="#storage" className="hover:underline">Storage ↓</a></nav>
        </header>

        <section id="ring-sizing" aria-labelledby="ring-sizing-heading" className="scroll-mt-24 pt-8 sm:pt-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            <div className="relative aspect-[1.25/1] overflow-hidden bg-[#EAE4DC] sm:aspect-[1.35/1]"><Image src="https://plus.unsplash.com/premium_photo-1674748385436-db725f68e312?q=80&w=1400&auto=format&fit=crop" alt="Gold signet ring resting on a stone surface" fill priority sizes="(max-width: 1023px) 100vw, 52vw" className="object-cover" /></div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#7D8870]">01 / Find your ring size</p>
              <h2 id="ring-sizing-heading" className="mt-5 font-serif text-[35px] font-normal leading-[1.08] sm:text-[44px]">Measure twice. Wear always.</h2>
              <ol className="mt-6 space-y-5 pl-5 text-[13px] leading-5 text-[#3E3B37] marker:font-medium"><li>Choose a ring that fits the finger you’ll wear it on.</li><li>Measure its inside diameter across the centre in millimetres. Do not include the metal.</li><li>Match it to the chart below. A jeweller’s ring sizer is the most accurate option.</li></ol>
              <p className="mt-6 bg-[#EAEBE3] px-4 py-4 text-[11px] leading-5 text-[#68715C]">Measure when your hands are warm, later in the day. Wider bands may feel tighter. Between sizes? Choose the larger fit or ask us for help.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="conversion-heading" className="mt-8 overflow-hidden border border-[#E2DBD0] bg-white p-4 sm:mt-10 sm:p-5">
          <h2 id="conversion-heading" className="text-[13px] font-semibold">Ring size conversion</h2>
          <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[520px] border-collapse text-left text-[11px]"><caption className="sr-only">UK ring size conversion chart</caption><thead><tr className="border-b border-[#E2DBD0] text-[#3E3B37]"><th scope="col" className="pb-3 font-semibold">UK size</th><th scope="col" className="pb-3 font-semibold">Inside diameter</th><th scope="col" className="pb-3 font-semibold">Circumference</th></tr></thead><tbody>{ringSizes.map(([size, diameter, circumference]) => <tr key={size} className="border-b border-[#F0ECE6] last:border-0"><th scope="row" className="py-3 font-normal text-[#5C5852]">{size}</th><td className="py-3 text-[#5C5852]">{diameter}</td><td className="py-3 text-[#5C5852]">{circumference}</td></tr>)}</tbody></table></div>
          <p className="mt-3 text-[10px] text-[#7D7870]">Measurements are approximate. Printed and on-screen rulers may not be to scale.</p>
        </section>

        <section id="materials-care" aria-labelledby="care-heading" className="scroll-mt-24 mt-10 sm:mt-14">
          <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#7D8870]">02 / Care, by material</p>
          <h2 id="care-heading" className="mt-5 font-serif text-[35px] font-normal leading-tight sm:text-[44px]">A little care goes a long way.</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3"><article className="border border-[#E2DBD0] bg-white p-4 sm:p-5"><h3 className="text-[13px] font-semibold">Solid gold</h3><p className="mt-4 text-[12px] leading-5 text-[#3E3B37]">Wash gently in lukewarm water with mild soap. Rinse and dry completely with a soft cloth. Avoid chlorine and abrasive cleaners.</p></article><article className="border border-[#E2DBD0] bg-white p-4 sm:p-5"><h3 className="text-[13px] font-semibold">Gold vermeil</h3><p className="mt-4 text-[12px] leading-5 text-[#3E3B37]">Wipe with a dry, soft cloth. Avoid soaking, polishing compounds and perfume directly on the piece. Plating naturally wears over time.</p></article><article className="border border-[#E2DBD0] bg-white p-4 sm:p-5"><h3 className="text-[13px] font-semibold">Sterling silver &amp; pearls</h3><p className="mt-4 text-[12px] leading-5 text-[#3E3B37]">Use a silver cloth on plain silver only. Keep pearls away from chemicals and soaking; gently wipe after wearing. Never use silver dip on pearls.</p></article></div>
        </section>

        <section id="storage" aria-labelledby="storage-heading" className="scroll-mt-24 mt-4 border border-[#E2DBD0] bg-white p-4 sm:mt-6 sm:p-5">
          <h2 id="storage-heading" className="font-serif text-[31px] font-normal leading-tight sm:text-[39px]">Last on. First off.</h2>
          <p className="mt-4 max-w-4xl text-[12px] leading-5 text-[#3E3B37] sm:text-[13px]">Put your jewellery on after skincare and perfume. Take it off before exercise, swimming and sleeping. Store each piece separately in a soft pouch, in a cool and dry place. Close chains before storing to prevent tangles.</p>
          <Link href="/contact" className="mt-5 block w-full border border-[#DDD7CE] bg-[#FAF8F5] py-3 text-center text-[11px] font-medium transition-colors hover:border-[#1C1B19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A543E]">Ask us about sizing or care</Link>
        </section>
      </div>
    </main>
  );
}
