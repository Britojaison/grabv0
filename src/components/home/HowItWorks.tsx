"use client";
import { useEffect, useRef } from "react";

const steps = [
  { num: "01", title: "Grab Your Grabv", desc: "Pick your favorite flavor — Classic Brown, Peppercorn, or Spiced Tomato." },
  { num: "02", title: "Add Your Protein", desc: "Toss in chicken, paneer, mushrooms, or whatever you're feeling today." },
  { num: "03", title: "Heat for 5 Minutes", desc: "Low heat, gentle simmer. Let the gravy do all the heavy lifting." },
  { num: "04", title: "Eat Like Royalty", desc: "Plate it up, dig in. Dinner that tastes like it took hours — in minutes." },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal-x").forEach((el) => el.classList.add("visible"));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 px-6 bg-[#0d1f0f] overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-medium uppercase tracking-widest text-[#f6d80e]">How It Works</span>
          <h2 className="text-5xl md:text-6xl font-kura text-white mt-3 leading-tight">
            Four steps to<br />
            <span className="text-[#f6d80e]">pure delicious.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-[#f6d80e]/20" />
          {steps.map((step, i) => (
            <div key={i} className={`reveal-x delay-${i + 1}`}>
              <div className="bg-[#136a36]/20 border border-[#136a36]/40 rounded-3xl p-8 hover:bg-[#136a36]/30 hover:border-[#f6d80e]/40 group"
                style={{ transition: "background-color 0.3s ease, border-color 0.3s ease" }}>
                <div className="text-[#f6d80e]/40 text-6xl font-kura leading-none mb-3">{step.num}</div>
                <h3 className="text-xl font-kura text-white mb-3">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
