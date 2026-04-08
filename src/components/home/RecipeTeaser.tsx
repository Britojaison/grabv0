"use client";
import Image from "next/image";
import Link from "next/link";

const recipes = [
  {
    title: "Butter Chicken Grabv",
    time: "12 min",
    tag: "Chicken",
    image: "/products/Smoked Makhani copy.png",
    bg: "#1a0a08",
  },
  {
    title: "Paneer Makhani Grabv",
    time: "10 min",
    tag: "Vegetarian",
    image: "/products/SMG Paneer butter masala V2 copy.png",
    bg: "#1a0d04",
  },
  {
    title: "Matar Paneer Grabv",
    time: "8 min",
    tag: "Vegan",
    image: "/products/Matar paneer gravy copy.png",
    bg: "#0d2010",
  },
];

export default function RecipeTeaser() {
  return (
    <section className="py-24 px-6 bg-[#136a36]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-medium uppercase tracking-widest text-[#f6d80e]">
            Recipes
          </span>
          <h2 className="text-5xl md:text-6xl font-kura text-white mt-3 leading-tight">
            Endless ways to
            <br />
            <span className="text-[#f6d80e]">grabv it.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {recipes.map((r, i) => (
            <Link
              href="/recipes"
              key={i}
              className="group block rounded-3xl overflow-hidden hover:scale-105"
              style={{ backgroundColor: r.bg, transition: "transform 0.3s ease" }}
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={r.image}
                  alt={r.title}
                  fill
                  className="object-contain p-6 group-hover:scale-110"
                  style={{ transition: "transform 0.5s ease" }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium uppercase tracking-widest text-[#f6d80e]">
                    {r.tag}
                  </span>
                  <span className="text-xs text-white/50 font-medium">{r.time}</span>
                </div>
                <h3 className="text-xl font-kura text-white">{r.title}</h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/recipes"
            className="inline-flex items-center gap-2 bg-[#f6d80e] text-[#136a36] px-8 py-4 rounded-full font-medium uppercase tracking-widest text-sm hover:bg-white hover:scale-105"
            style={{ transition: "background-color 0.25s ease, transform 0.25s ease" }}
          >
            Explore All Recipes
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
