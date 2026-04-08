"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

const values = [
  {
    title: "No Preservatives. Ever.",
    desc: "We made a promise on day one — nothing artificial goes into our gravy. That promise hasn't changed.",
  },
  {
    title: "Slow is the Only Way",
    desc: "You can't rush good gravy. Every batch simmers for hours to build the kind of depth that shortcuts can't fake.",
  },
  {
    title: "Small Batches, Big Care",
    desc: "We never scale up at the cost of quality. Small batches mean every jar gets the attention it deserves.",
  },
  {
    title: "Honest Ingredients",
    desc: "We source fresh, local produce. What's on the label is exactly what's in the jar — nothing more, nothing less.",
  },
];

const timeline = [
  {
    year: "2019",
    title: "The Idea",
    desc: "Frustrated by bland, preservative-laden gravies, our founder started experimenting in a home kitchen.",
  },
  {
    year: "2020",
    title: "First Batch",
    desc: "The first 50 jars were given to friends and family. The feedback was unanimous: this is something special.",
  },
  {
    year: "2021",
    title: "Going Local",
    desc: "Grabv started selling at local farmers markets and food festivals. Sold out every single time.",
  },
  {
    year: "2023",
    title: "Online Launch",
    desc: "We took grabv online and shipped our first 1,000 orders in under a week.",
  },
  {
    year: "2025",
    title: "Six Flavors",
    desc: "After years of recipe development, we launched our full lineup of six slow-cooked gravies.",
  },
  {
    year: "2026",
    title: "Still Growing",
    desc: "Thousands of home cooks across India now cook with grabv. And we're just getting started.",
  },
];

export default function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (timelineRef.current) observer.observe(timelineRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#fdf8ee]">
      {/* Hero */}
      <div className="bg-[#0d1f0f] pt-32 pb-24 px-6 relative overflow-hidden">
        <div className="blob absolute w-96 h-96 bg-[#136a36]/30 -top-20 -right-20" />
        <div className="blob absolute w-64 h-64 bg-[#f6d80e]/10 bottom-0 left-10" />
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="text-xs font-medium uppercase tracking-widest text-[#f6d80e]">
            About Us
          </span>
          <h1
            className="text-6xl md:text-8xl font-kura text-white mt-4 leading-none mb-8"
          >
            Gravy made
            <br />
            <span className="text-[#f6d80e]">the right way.</span>
          </h1>
          <p className="text-white/60 text-xl max-w-2xl leading-relaxed">
            Grabv started with a simple frustration: why does store-bought gravy
            taste like nothing? We set out to fix that — one slow-cooked batch
            at a time.
          </p>
        </div>
      </div>

      {/* Mission statement */}
      <div className="bg-[#f6d80e] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-4xl md:text-5xl font-kura text-[#136a36] leading-tight"
          >
            "We believe everyone deserves a home-cooked meal that tastes like it
            took all day — even when it didn't."
          </p>
          <p className="mt-6 text-[#136a36]/60 font-medium uppercase tracking-widest text-sm">
            — The Grabv Team
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="py-24 px-6 bg-[#fdf8ee]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-medium uppercase tracking-widest text-[#136a36]">
              What We Stand For
            </span>
            <h2
              className="text-5xl font-kura text-[#136a36] mt-3"
            >
              Our values.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="group bg-white rounded-3xl p-8 border border-[#0d1f0f]/5 hover:shadow-xl transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-kura text-white mb-4"
                  style={{ backgroundColor: "#136a36" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3
                  className="text-2xl font-kura text-[#136a36] mb-3"
                >
                  {v.title}
                </h3>
                <p className="text-[#136a36]/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="py-24 px-6 bg-[#0d1f0f]" ref={timelineRef}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-medium uppercase tracking-widest text-[#f6d80e]">
              Our Story
            </span>
            <h2
              className="text-5xl font-kura text-white mt-3"
            >
              How we got here.
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-[#136a36]/40" />

            <div className="space-y-10">
              {timeline.map((t, i) => (
                <div
                  key={i}
                  className={`reveal delay-${Math.min(i + 1, 5)} timeline-item relative pl-16`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 top-1 w-4 h-4 rounded-full bg-[#f6d80e] border-4 border-[#0d1f0f] -translate-x-1/2" />

                  <div className="bg-[#136a36]/10 border border-[#136a36]/20 rounded-2xl p-6 hover:border-[#f6d80e]/30 transition-colors">
                    <span className="text-[#f6d80e] text-xs font-medium uppercase tracking-widest">
                      {t.year}
                    </span>
                    <h3
                      className="text-xl font-kura text-white mt-1 mb-2"
                    >
                      {t.title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {t.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="py-20 px-6 bg-[#136a36]">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: "50K+", label: "Jars Sold" },
            { num: "6", label: "Flavors" },
            { num: "0", label: "Preservatives" },
            { num: "5 min", label: "To Dinner" },
          ].map((s, i) => (
            <div key={i}>
              <div
                className="text-5xl font-kura text-[#f6d80e] mb-2"
              >
                {s.num}
              </div>
              <div className="text-white/60 text-sm font-medium uppercase tracking-widest">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="py-20 px-6 bg-[#fdf8ee] text-center">
        <h2
          className="text-4xl font-kura text-[#136a36] mb-4"
        >
          Ready to taste the difference?
        </h2>
        <p className="text-[#136a36]/60 mb-8">
          Join the grabv family. Your best meal is 5 minutes away.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-[#136a36] text-white px-8 py-4 rounded-full font-medium uppercase tracking-widest text-sm hover:bg-[#f70132] transition-[transform,background-color,color,border-color] duration-300 hover:scale-105"
        >
          Shop Grabv →
        </Link>
      </div>
    </div>
  );
}
