"use client";
import { useState } from "react";

const recipes = [
  {
    title: "Butter Chicken Grabv",
    time: "12 min",
    emoji: "🍗",
    tag: "Chicken",
    tagColor: "#f70132",
    gravy: "Classic Brown Gravy",
    serves: 4,
    ingredients: [
      "1 jar Grabv Classic Brown Gravy",
      "500g chicken breast, cubed",
      "2 tbsp butter",
      "1 tsp garam masala",
      "Fresh cream to finish",
      "Coriander to garnish",
    ],
    steps: [
      "Heat butter in a pan over medium heat.",
      "Add chicken and sear until golden, about 4 minutes.",
      "Pour in the entire jar of Grabv Classic Brown Gravy.",
      "Stir in garam masala and simmer for 6–8 minutes.",
      "Finish with a swirl of cream and fresh coriander.",
      "Serve with naan or rice.",
    ],
  },
  {
    title: "Paneer Makhani Grabv",
    time: "10 min",
    emoji: "🧀",
    tag: "Vegetarian",
    tagColor: "#136a36",
    gravy: "Spiced Tomato Gravy",
    serves: 3,
    ingredients: [
      "1 jar Grabv Spiced Tomato Gravy",
      "250g paneer, cubed",
      "1 tbsp butter",
      "1 tsp kasuri methi",
      "2 tbsp fresh cream",
      "Salt to taste",
    ],
    steps: [
      "Lightly pan-fry paneer cubes until golden.",
      "Heat butter in a pan, add the Grabv Spiced Tomato Gravy.",
      "Add paneer and kasuri methi, stir gently.",
      "Simmer for 5–6 minutes on low heat.",
      "Swirl in cream and adjust salt.",
      "Serve hot with butter naan.",
    ],
  },
  {
    title: "Mushroom Pepper Grabv",
    time: "8 min",
    emoji: "🍄",
    tag: "Vegan",
    tagColor: "#0d1f0f",
    gravy: "Peppercorn Gravy",
    serves: 2,
    ingredients: [
      "1 jar Grabv Peppercorn Gravy",
      "300g button mushrooms, halved",
      "1 tbsp olive oil",
      "1 tsp thyme",
      "Fresh parsley to garnish",
    ],
    steps: [
      "Sauté mushrooms in olive oil until golden.",
      "Add thyme and toss for 30 seconds.",
      "Pour in Grabv Peppercorn Gravy.",
      "Simmer for 5 minutes until mushrooms are coated.",
      "Garnish with parsley and serve on toast or pasta.",
    ],
  },
  {
    title: "Coconut Prawn Grabv",
    time: "15 min",
    emoji: "🦐",
    tag: "Seafood",
    tagColor: "#f70132",
    gravy: "Coconut Korma Gravy",
    serves: 3,
    ingredients: [
      "1 jar Grabv Coconut Korma Gravy",
      "400g prawns, cleaned",
      "1 tbsp coconut oil",
      "1 tsp turmeric",
      "Curry leaves",
      "Lime to finish",
    ],
    steps: [
      "Heat coconut oil, add curry leaves and turmeric.",
      "Add prawns and cook for 2 minutes per side.",
      "Pour in Grabv Coconut Korma Gravy.",
      "Simmer for 5–6 minutes until prawns are cooked through.",
      "Squeeze lime and serve with steamed rice.",
    ],
  },
  {
    title: "Egg Bhurji Grabv",
    time: "7 min",
    emoji: "🥚",
    tag: "Vegetarian",
    tagColor: "#136a36",
    gravy: "Ginger Garlic Gravy",
    serves: 2,
    ingredients: [
      "½ jar Grabv Ginger Garlic Gravy",
      "4 eggs",
      "1 onion, finely chopped",
      "1 green chili",
      "Coriander to garnish",
    ],
    steps: [
      "Sauté onion and chili until soft.",
      "Add Grabv Ginger Garlic Gravy and stir.",
      "Crack in eggs and scramble everything together.",
      "Cook for 3–4 minutes until eggs are set.",
      "Garnish with coriander and serve with pav.",
    ],
  },
  {
    title: "Smoky Tofu Grabv",
    time: "10 min",
    emoji: "🫘",
    tag: "Vegan",
    tagColor: "#0d1f0f",
    gravy: "Smoky Onion Gravy",
    serves: 2,
    ingredients: [
      "1 jar Grabv Smoky Onion Gravy",
      "300g firm tofu, cubed",
      "1 tbsp sesame oil",
      "1 tsp smoked paprika",
      "Spring onions to garnish",
    ],
    steps: [
      "Press tofu and cube it.",
      "Pan-fry in sesame oil until crispy on all sides.",
      "Add smoked paprika and toss.",
      "Pour in Grabv Smoky Onion Gravy.",
      "Simmer for 5 minutes and garnish with spring onions.",
    ],
  },
];

const tags = ["All", "Chicken", "Vegetarian", "Vegan", "Seafood"];

export default function RecipesPage() {
  const [activeTag, setActiveTag] = useState("All");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered =
    activeTag === "All"
      ? recipes
      : recipes.filter((r) => r.tag === activeTag);

  return (
    <div className="min-h-screen bg-[#fdf8ee]">
      {/* Hero */}
      <div className="bg-[#136a36] pt-32 pb-20 px-6 text-center">
        <span className="text-xs font-medium uppercase tracking-widest text-[#f6d80e]">
          Recipes
        </span>
        <h1
          className="text-6xl md:text-8xl font-kura text-white mt-4 leading-none"
        >
          Endless ways to
          <br />
          <span className="text-[#f6d80e]">grabv it.</span>
        </h1>
        <p className="text-white/50 mt-6 max-w-md mx-auto text-lg">
          Quick, delicious recipes for every protein and every craving.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="sticky top-16 z-30 bg-[#fdf8ee]/90 backdrop-blur-md border-b border-[#0d1f0f]/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex gap-3 overflow-x-auto pb-1">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className="whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium uppercase tracking-widest transition-all duration-300"
              style={{
                backgroundColor:
                  activeTag === tag ? "#136a36" : "transparent",
                color: activeTag === tag ? "white" : "#0d1f0f",
                border: `2px solid ${activeTag === tag ? "#136a36" : "#0d1f0f20"}`,
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Recipes */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((r, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl overflow-hidden border border-[#0d1f0f]/5 hover:shadow-2xl transition-all duration-300 cursor-pointer"
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              {/* Emoji header */}
              <div
                className="flex items-center justify-center h-44 text-7xl"
                style={{ backgroundColor: r.tagColor + "15" }}
              >
                <span className="transition-transform duration-300 hover:scale-110 inline-block">
                  {r.emoji}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-xs font-medium uppercase tracking-widest px-3 py-1 rounded-full text-white"
                    style={{ backgroundColor: r.tagColor }}
                  >
                    {r.tag}
                  </span>
                  <span className="text-xs text-[#136a36]/40 font-medium">
                    ⏱ {r.time}
                  </span>
                </div>

                <h3
                  className="text-xl font-kura text-[#136a36] mb-2"
                >
                  {r.title}
                </h3>
                <p className="text-xs text-[#136a36] font-medium uppercase tracking-widest mb-4">
                  Uses: {r.gravy}
                </p>

                {/* Expanded content */}
                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{ maxHeight: expanded === i ? "600px" : "0" }}
                >
                  <div className="border-t border-[#0d1f0f]/10 pt-4 mt-2">
                    <h4 className="text-xs font-medium uppercase tracking-widest text-[#136a36]/40 mb-3">
                      Ingredients
                    </h4>
                    <ul className="space-y-1 mb-5">
                      {r.ingredients.map((ing, j) => (
                        <li
                          key={j}
                          className="text-sm text-[#136a36]/70 flex items-start gap-2"
                        >
                          <span className="text-[#136a36] mt-0.5">•</span>
                          {ing}
                        </li>
                      ))}
                    </ul>
                    <h4 className="text-xs font-medium uppercase tracking-widest text-[#136a36]/40 mb-3">
                      Steps
                    </h4>
                    <ol className="space-y-2">
                      {r.steps.map((step, j) => (
                        <li
                          key={j}
                          className="text-sm text-[#136a36]/70 flex items-start gap-3"
                        >
                          <span className="font-medium text-[#136a36] text-xs mt-0.5 shrink-0">
                            {j + 1}.
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-[#136a36]/40">
                    Serves {r.serves}
                  </span>
                  <span className="text-xs font-medium text-[#136a36] uppercase tracking-widest">
                    {expanded === i ? "Close ↑" : "View Recipe ↓"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
