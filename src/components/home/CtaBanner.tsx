import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="py-24 px-6 bg-[#f6d80e] relative overflow-hidden">
      {/* Background blobs */}
      <div className="blob absolute w-96 h-96 bg-[#f70132]/20 -top-20 -right-20 opacity-50" />
      <div className="blob absolute w-64 h-64 bg-[#136a36]/20 -bottom-10 -left-10 opacity-50" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="text-4xl mb-6 float font-kura text-[#136a36]">G</div>
        <h2
          className="text-5xl md:text-7xl font-kura text-[#136a36] leading-tight mb-6"
        >
          Ready to
          <br />
          grabv it?
        </h2>
        <p className="text-[#136a36]/60 text-lg mb-10 max-w-md mx-auto">
          Join thousands of home cooks who've discovered the joy of real gravy
          without the effort.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/products"
            className="bg-[#0d1f0f] text-white px-8 py-4 rounded-full font-medium uppercase tracking-widest text-sm hover:bg-[#f70132] transition-[transform,background-color,color,border-color] duration-300 hover:scale-105"
          >
            Shop Now →
          </Link>
          <Link
            href="/about"
            className="border-2 border-[#0d1f0f] text-[#136a36] px-8 py-4 rounded-full font-medium uppercase tracking-widest text-sm hover:bg-[#0d1f0f] hover:text-white transition-all duration-300"
          >
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
