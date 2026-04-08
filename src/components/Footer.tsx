import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0d1f0f] text-white">
      {/* Marquee strip */}
      <div className="bg-[#f6d80e] text-[#136a36] py-3 overflow-hidden">
        <div className="marquee-track">
          {Array(8)
            .fill(null)
            .map((_, i) => (
              <span
                key={i}
                className="text-sm font-medium uppercase tracking-widest px-8 whitespace-nowrap"
              >
                Zero Preservatives &nbsp;•&nbsp; Slow Cooked &nbsp;•&nbsp;
                Batch Made &nbsp;•&nbsp; Just Add Protein &nbsp;•&nbsp;
              </span>
            ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-[#f6d80e] rounded-full flex items-center justify-center font-medium text-[#136a36] text-lg">
              G
            </div>
            <span
              className="text-3xl font-kura"
            >
              grabv
            </span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            Real gravy, slow cooked in small batches. No shortcuts, no
            preservatives — just pure, honest flavor ready in minutes.
          </p>
          <div className="flex gap-4 mt-6">
            {["Instagram", "Facebook", "Twitter"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs font-medium uppercase tracking-widest text-white/40 hover:text-[#f6d80e] transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-xs font-medium uppercase tracking-widest text-[#f6d80e] mb-4">
            Explore
          </h4>
          <ul className="space-y-3">
            {[
              { href: "/products", label: "Products" },
              { href: "/recipes", label: "Recipes" },
              { href: "/about", label: "About Us" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-xs font-medium uppercase tracking-widest text-[#f6d80e] mb-4">
            Stay in the know
          </h4>
          <p className="text-sm text-white/60 mb-4">
            New flavors, recipes, and restocks — straight to your inbox.
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#f6d80e]"
            />
            <button
              type="submit"
              className="bg-[#f6d80e] text-[#136a36] px-4 py-2 rounded-full text-sm font-medium hover:bg-[#f70132] hover:text-white transition-all"
            >
              →
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="text-xs text-white/30">
          © 2026 Grabv. All rights reserved.
        </p>
        <p className="text-xs text-white/30">
          Made with love. No preservatives added.
        </p>
      </div>
    </footer>
  );
}
