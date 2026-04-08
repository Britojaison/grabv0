export default function MarqueeStrip() {
  const items = [
    "Slow Cooked",
    "Zero Preservatives",
    "Batch Made",
    "All Natural",
    "Ready in Minutes",
    "Made with Love",
  ];

  return (
    <div className="bg-[#136a36] text-white py-4 overflow-hidden border-y-4 border-[#f6d80e]">
      <div className="marquee-track">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="text-sm font-medium uppercase tracking-widest px-8 whitespace-nowrap"
          >
            {item} &nbsp;•&nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}
