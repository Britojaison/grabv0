"use client";
import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "Smoked Makhani",
    tagline: "Slow-smoked tomatoes, rich butter, deep warmth.",
    badge: "Best Seller",
    badgeColor: "#f70132",
    image: "/products/Smoked Makhani copy.png",
    bg: "#1a0a08",
    price: "₹199",
  },
  {
    name: "Matar Paneer Gravy",
    tagline: "Garden peas, fresh paneer, classic spice.",
    badge: "Fan Fav",
    badgeColor: "#f6d80e",
    image: "/products/Matar paneer gravy copy.png",
    bg: "#0d2010",
    price: "₹199",
  },
  {
    name: "Paneer Butter Masala",
    tagline: "Creamy, aromatic, restaurant-style at home.",
    badge: "New",
    badgeColor: "#136a36",
    image: "/products/SMG Paneer butter masala V2 copy.png",
    bg: "#1a0d04",
    price: "₹219",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-24 px-6 bg-[#fdf8ee]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-xs font-medium uppercase tracking-widest text-[#136a36]">
              Our Products
            </span>
            <h2 className="text-5xl md:text-6xl font-kura text-[#136a36] mt-3 leading-tight">
              Pick your
              <br />
              <span className="text-[#f70132]">flavor.</span>
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-[#136a36] hover:text-[#f70132] group"
            style={{ transition: "color 0.25s ease" }}
          >
            View All Products
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <div
              key={i}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
              style={{ backgroundColor: p.bg }}
            >
              {/* Badge */}
              <div
                className="absolute top-5 left-5 z-10 px-3 py-1 rounded-full text-xs font-medium uppercase tracking-widest"
                style={{
                  backgroundColor: p.badgeColor,
                  color: p.badgeColor === "#f6d80e" ? "#0d1f0f" : "white",
                }}
              >
                {p.badge}
              </div>

              {/* Product image */}
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-contain p-4"
                  style={{ transition: "transform 0.5s ease" }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  style={{ transition: "opacity 0.5s ease" }}
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-contain p-4 scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </div>

              {/* Info */}
              <div className="p-6 bg-white/5 backdrop-blur-sm">
                <h3 className="text-2xl font-kura text-white mb-2">{p.name}</h3>
                <p className="text-white/60 text-sm mb-4">{p.tagline}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-medium text-[#f6d80e]">{p.price}</span>
                  <button
                    className="bg-[#f6d80e] text-[#136a36] px-5 py-2 rounded-full text-sm font-medium hover:bg-white hover:scale-105"
                    style={{ transition: "background-color 0.25s ease, transform 0.25s ease" }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
