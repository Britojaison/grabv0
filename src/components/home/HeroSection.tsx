"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    // Single rAF — no setTimeout, no layout thrash
    requestAnimationFrame(() => {
      el.classList.add("visible");
    });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d1f0f]">
      {/* Background blobs — GPU only (transform), no border-radius animation */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="blob absolute w-[600px] h-[600px] bg-[#136a36]/40 -top-32 -left-32 opacity-60" />
        <div className="blob absolute w-[400px] h-[400px] bg-[#f6d80e]/20 bottom-0 right-0 opacity-40"
          style={{ animationDelay: "3s" }} />
        <div className="blob absolute w-[300px] h-[300px] bg-[#f70132]/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30"
          style={{ animationDelay: "6s" }} />
      </div>

      {/* Spinning badge */}
      <div className="absolute top-32 right-8 md:right-24 z-10" aria-hidden="true">
        <div className="relative w-28 h-28">
          <svg className="spin-slow absolute inset-0 w-full h-full" viewBox="0 0 100 100">
            <defs>
              <path id="circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
            </defs>
            <text fill="#f6d80e" fontSize="9" fontWeight="500">
              <textPath href="#circle">• SLOW COOKED • BATCH MADE • ZERO PRESERVATIVES •</textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-kura text-[#f6d80e]">G</span>
          </div>
        </div>
      </div>

      {/* Main content — CSS reveal, no JS style mutations */}
      <div
        ref={contentRef}
        className="reveal relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 bg-[#f6d80e]/10 border border-[#f6d80e]/30 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 bg-[#f6d80e] rounded-full animate-pulse" />
          <span className="text-[#f6d80e] text-xs font-medium uppercase tracking-widest">
            Zero Preservatives · Freshly Made
          </span>
        </div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-kura text-white leading-none tracking-tight mb-6">
          Real Gravy.<br />
          <span className="text-[#f6d80e]">Zero Fuss.</span>
        </h1>

        <p className="text-white/60 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          Slow-cooked in small batches. Just add chicken, paneer, or whatever
          you love — heat for a few minutes and eat like royalty.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/products"
            className="group bg-[#f6d80e] text-[#136a36] px-8 py-4 rounded-full font-medium uppercase tracking-widest text-sm hover:bg-white hover:scale-105"
            style={{ transition: "background-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease" }}
          >
            Grab Your Grabv
            <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/recipes"
            className="border border-white/30 text-white px-8 py-4 rounded-full font-medium uppercase tracking-widest text-sm hover:border-[#f6d80e] hover:text-[#f6d80e]"
            style={{ transition: "border-color 0.25s ease, color 0.25s ease" }}
          >
            See Recipes
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="mt-20 flex flex-col items-center gap-2 opacity-40">
          <span className="text-white text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-white/40 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[40%] bg-[#f6d80e]"
              style={{ animation: "scrollLine 2s ease-in-out infinite", willChange: "transform" }} />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
      `}</style>
    </section>
  );
}
