"use client";
import { useEffect, useRef } from "react";

const features = [
  { title: "Zero Preservatives", desc: "No artificial additives, no shortcuts. What goes in is exactly what nature intended.", color: "#136a36" },
  { title: "Slow Cooked", desc: "Every batch simmers low and slow for hours, building deep, layered flavor you can taste.", color: "#f70132" },
  { title: "Small Batches", desc: "We never mass-produce. Each batch is crafted with care so quality never slips.", color: "#f6d80e" },
  { title: "Ready in Minutes", desc: "Add your protein, heat for 5 minutes, and you've got a restaurant-quality meal at home.", color: "#136a36" },
  { title: "Freshly Made", desc: "Made fresh and sealed at peak flavor. No sitting on shelves for months.", color: "#f70132" },
  { title: "Endlessly Versatile", desc: "Chicken, paneer, mushrooms, tofu — grabv works with whatever you love.", color: "#f6d80e" },
];

export default function WhyGrabv() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 px-6 bg-[#fdf8ee]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-medium uppercase tracking-widest text-[#136a36]">Why Grabv</span>
          <h2 className="text-5xl md:text-6xl font-kura text-[#136a36] mt-3 leading-tight">
            Gravy the way it<br />
            <span className="text-[#136a36]">should be.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className={`reveal delay-${i + 1} group bg-white rounded-3xl p-8 border border-[#136a36]/10 hover:border-transparent hover:shadow-xl cursor-default`}
              style={{ transition: "opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s ease" }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-sm font-kura text-white mb-5"
                style={{ backgroundColor: f.color }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-xl font-kura text-[#136a36] mb-3">{f.title}</h3>
              <p className="text-[#136a36]/60 text-sm leading-relaxed">{f.desc}</p>
              <div
                className="mt-6 h-1 w-0 group-hover:w-full rounded-full"
                style={{ backgroundColor: f.color, transition: "width 0.4s ease" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
