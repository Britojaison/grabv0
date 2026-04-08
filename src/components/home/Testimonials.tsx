"use client";
import { useState } from "react";

const testimonials = [
  {
    quote: "I made paneer grabv for dinner and my family thought I'd been cooking for hours. This stuff is unreal.",
    name: "Priya M.",
    location: "Mumbai",
  },
  {
    quote: "Finally a gravy that tastes like my mom's cooking. No weird aftertaste, no preservatives — just pure flavor.",
    name: "Rahul K.",
    location: "Bangalore",
  },
  {
    quote: "The peppercorn one is absolutely addictive. I've ordered three jars this month already.",
    name: "Ananya S.",
    location: "Delhi",
  },
  {
    quote: "As someone who can't cook, grabv has genuinely changed my life. Dinner in 10 minutes, every night.",
    name: "Vikram T.",
    location: "Pune",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 px-6 bg-[#fdf8ee]">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-xs font-medium uppercase tracking-widest text-[#136a36]">
          What People Say
        </span>
        <h2 className="text-5xl md:text-6xl font-kura text-[#136a36] mt-3 mb-16 leading-tight">
          The grabv<br />
          <span className="text-[#136a36]">fan club.</span>
        </h2>

        <div className="relative min-h-[200px]">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="absolute inset-0 flex flex-col items-center justify-center"
              style={{
                opacity: active === i ? 1 : 0,
                transform: active === i ? "translateY(0)" : "translateY(20px)",
                pointerEvents: active === i ? "auto" : "none",
                transition: "opacity 0.5s ease, transform 0.5s ease",
              }}
            >
              <blockquote className="text-2xl md:text-3xl font-kura text-[#136a36] leading-tight mb-6 max-w-2xl">
                "{t.quote}"
              </blockquote>
              <div className="text-sm font-medium text-[#136a36] uppercase tracking-widest">
                {t.name} · {t.location}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-3 mt-16">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="rounded-full"
              style={{
                width: active === i ? "32px" : "10px",
                height: "10px",
                backgroundColor: active === i ? "#136a36" : "#0d1f0f20",
                transition: "width 0.3s ease, background-color 0.3s ease",
              }}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
