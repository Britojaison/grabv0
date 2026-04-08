"use client";
import { useState } from "react";
import Image from "next/image";

const products = [
  {
    name: "Smoked Makhani",
    tagline: "Slow-smoked tomatoes, rich butter, deep warmth.",
    desc: "Our signature makhani — slow-cooked with fire-roasted tomatoes and real butter. No shortcuts, no concentrates. Just pure, smoky depth in every spoonful.",
    badge: "Best Seller",
    badgeColor: "#f70132",
    image: "/products/Smoked Makhani copy.png",
    bg: "#1a0a08",
    price: "₹199",
    weight: "300g",
    serves: "3–4",
    tags: ["Veg Friendly", "Non-Veg Friendly", "Gluten Free"],
  },
  {
    name: "Matar Paneer Gravy",
    tagline: "Garden peas, fresh paneer, classic spice.",
    desc: "A beloved classic — tender green peas in a rich, spiced onion-tomato gravy. Ready for paneer, tofu, or just a big bowl of rice.",
    badge: "Fan Fav",
    badgeColor: "#f6d80e",
    image: "/products/Matar paneer gravy copy.png",
    bg: "#0d2010",
    price: "₹199",
    weight: "300g",
    serves: "3–4",
    tags: ["Vegetarian", "Gluten Free"],
  },
  {
    name: "Paneer Butter Masala",
    tagline: "Creamy, aromatic, restaurant-style at home.",
    desc: "The restaurant favourite, slow-cooked in small batches. Cashew-cream base, whole spices, and a finish that coats every bite perfectly.",
    badge: "New",
    badgeColor: "#136a36",
    image: "/products/SMG Paneer butter masala V2 copy.png",
    bg: "#1a0d04",
    price: "₹219",
    weight: "300g",
    serves: "3–4",
    tags: ["Vegetarian", "Contains Nuts"],
  },
  {
    name: "All Purpose Paste",
    tagline: "The base for everything. Seriously, everything.",
    desc: "Our all-purpose masala paste — slow-cooked onions, ginger, garlic, and whole spices. Use it as a base for any curry, marinade, or stir-fry.",
    badge: "Versatile",
    badgeColor: "#f6d80e",
    image: "/products/All Purpose Paste copy.png",
    bg: "#1a1008",
    price: "₹179",
    weight: "250g",
    serves: "4–6",
    tags: ["Vegan", "Gluten Free"],
  },
];

export default function ProductsPage() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#fdf8ee]">
      {/* Hero */}
      <div className="bg-[#0d1f0f] pt-32 pb-20 px-6 text-center">
        <span className="text-xs font-medium uppercase tracking-widest text-[#f6d80e]">
          Our Products
        </span>
        <h1 className="text-6xl md:text-8xl font-kura text-white mt-4 leading-none">
          Pick your
          <br />
          <span className="text-[#f6d80e]">flavor.</span>
        </h1>
        <p className="text-white/50 mt-6 max-w-md mx-auto text-lg">
          Slow-cooked gravies and pastes. Zero preservatives. Infinite possibilities.
        </p>
      </div>

      {/* Products grid */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((p, i) => (
            <div
              key={i}
              className="group rounded-3xl overflow-hidden cursor-pointer hover:scale-[1.02] hover:shadow-2xl"
              style={{
                backgroundColor: p.bg,
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onClick={() => setSelected(selected === i ? null : i)}
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div className="relative w-full sm:w-56 h-56 shrink-0">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-contain p-6 group-hover:scale-105"
                    style={{ transition: "transform 0.5s ease" }}
                    sizes="(max-width: 640px) 100vw, 224px"
                  />
                </div>

                {/* Info */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span
                        className="inline-block px-3 py-1 rounded-full text-xs font-medium uppercase tracking-widest"
                        style={{
                          backgroundColor: p.badgeColor,
                          color: p.badgeColor === "#f6d80e" ? "#0d1f0f" : "white",
                        }}
                      >
                        {p.badge}
                      </span>
                      <span className="text-white/30 text-xs">{p.weight} · Serves {p.serves}</span>
                    </div>

                    <h3 className="text-2xl font-kura text-white mb-1">{p.name}</h3>
                    <p className="text-white/60 text-sm mb-3">{p.tagline}</p>

                    {/* Expandable desc */}
                    <div
                      className="overflow-hidden"
                      style={{
                        maxHeight: selected === i ? "200px" : "0",
                        transition: "max-height 0.4s ease",
                      }}
                    >
                      <p className="text-white/70 text-sm leading-relaxed mb-3">{p.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((tag) => (
                          <span key={tag} className="text-xs px-2 py-1 rounded-full bg-white/10 text-white/60">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-medium text-[#f6d80e]">{p.price}</span>
                    <button
                      className="bg-[#f6d80e] text-[#136a36] px-5 py-2 rounded-full text-sm font-medium hover:bg-white hover:scale-105"
                      style={{ transition: "background-color 0.25s ease, transform 0.25s ease" }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="bg-[#136a36] py-16 px-6 text-center">
        <h2 className="text-4xl font-kura text-white mb-4">
          Can't decide? Try the bundle.
        </h2>
        <p className="text-white/60 mb-8">
          Get all 4 products at a special price. Free shipping included.
        </p>
        <button
          className="bg-[#f6d80e] text-[#136a36] px-8 py-4 rounded-full font-medium uppercase tracking-widest text-sm hover:bg-white hover:scale-105"
          style={{ transition: "background-color 0.25s ease, transform 0.25s ease" }}
        >
          Get the Grabv Bundle — ₹699
        </button>
      </div>
    </div>
  );
}
