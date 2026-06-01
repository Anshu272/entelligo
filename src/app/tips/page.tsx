"use client";

import { useState } from "react";

const tips = [
  {
    title: "Salt your pasta water",
    emoji: "🧂",
    category: "Basics",
    color: "from-blue-50 to-sky-50",
    short: "Your pasta water should taste like the sea.",
    detail:
      "Add about 1 tablespoon of salt per litre of water. This is your only chance to season the pasta itself — no amount of sauce will fix bland noodles. Add salt after the water boils, stir once, then add the pasta.",
  },
  {
    title: "Let meat rest after cooking",
    emoji: "🥩",
    category: "Meat",
    color: "from-red-50 to-rose-50",
    short: "Patience makes it juicier.",
    detail:
      "When you cook meat, the juices get pushed to the center. If you cut it right away, those juices spill out onto the board. Let it rest for 5-10 minutes so the juices redistribute evenly. Much more tender result.",
  },
  {
    title: "Mise en place",
    emoji: "🔪",
    category: "Basics",
    color: "from-slate-50 to-gray-50",
    short: "Prep everything before you start cooking.",
    detail:
      "Read the entire recipe first. Chop vegetables, measure spices, and have everything ready before you turn on the stove. This prevents burning things while you scramble to dice an onion mid-cook.",
  },
  {
    title: "Don't overcrowd the pan",
    emoji: "🍳",
    category: "Technique",
    color: "from-amber-50 to-yellow-50",
    short: "Give your food room to breathe.",
    detail:
      "Too much food in a pan drops the temperature — food steams instead of searing. Cook in batches. You want a sizzle, not a hiss. This is the secret to a golden-brown crust on everything.",
  },
  {
    title: "Toast your spices",
    emoji: "🌶️",
    category: "Flavor",
    color: "from-orange-50 to-amber-50",
    short: "Dry-toast spices to unlock their full aroma.",
    detail:
      "Whole spices like cumin, coriander, and mustard seeds should be toasted in a dry pan over medium heat for about a minute until fragrant. This releases essential oils and deepens the flavor significantly.",
  },
  {
    title: "Acid brightens everything",
    emoji: "🍋",
    category: "Flavor",
    color: "from-lime-50 to-green-50",
    short: "A squeeze of lemon can save a dish.",
    detail:
      "If a dish tastes flat even with enough salt, it needs acid. A splash of lemon juice, lime, or vinegar at the end makes all flavors pop. Works on soups, stews, pastas, and grilled meats.",
  },
  {
    title: "Use a hot pan for eggs",
    emoji: "🥚",
    category: "Technique",
    color: "from-yellow-50 to-amber-50",
    short: "Medium-high heat, butter, and confidence.",
    detail:
      "For scrambled eggs, heat butter over medium-high heat. Add beaten eggs and stir immediately. Pull off heat occasionally to control cooking. Remove while slightly underdone — residual heat finishes them.",
  },
  {
    title: "Fresh herbs go last",
    emoji: "🌿",
    category: "Flavor",
    color: "from-emerald-50 to-green-50",
    short: "Add delicate herbs right before serving.",
    detail:
      "Basil, cilantro, mint, and parsley lose flavor and color when cooked too long. Stir them in at the very end or use as garnish. Hardy herbs like rosemary and thyme handle longer cooking times.",
  },
];

const categories = ["All", "Basics", "Technique", "Flavor", "Meat"];

export default function TipsPage() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = filter === "All" ? tips : tips.filter((t) => t.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Kitchen Tips</h1>
      <p className="text-muted-foreground mb-8">
        Things every home cook should know. Click a card to learn more.
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => { setFilter(c); setExpanded(null); }}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
              filter === c
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-accent"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((tip) => {
          const idx = tips.indexOf(tip);
          const isOpen = expanded === idx;

          return (
            <div
              key={tip.title}
              onClick={() => setExpanded(isOpen ? null : idx)}
              className={`cursor-pointer rounded-2xl border p-5 transition-all duration-200 bg-gradient-to-br ${tip.color} ${
                isOpen ? "ring-2 ring-primary/30 shadow-lg" : "hover:shadow-md hover:-translate-y-0.5"
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl shrink-0">
                  {tip.emoji}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-black">{tip.title}</p>
                    <span className="text-[10px] bg-background/60 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      {tip.category}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{tip.short}</p>
                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-foreground/10">
                      <p className="text-sm leading-relaxed text-foreground/80">
                        {tip.detail}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
