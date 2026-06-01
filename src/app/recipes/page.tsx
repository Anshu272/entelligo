"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const recipes = [
  {
    name: "Butter Chicken",
    cuisine: "Indian",
    time: "45 min",
    difficulty: "Medium",
    servings: 4,
    image: "/images/butter-chicken.jpeg",
    ingredients: [
      "500g chicken thighs",
      "1 cup yogurt",
      "2 tbsp butter",
      "1 can tomato puree",
      "1 tsp garam masala",
      "1 tsp turmeric",
      "Fresh cream",
      "Garlic, ginger, onion",
    ],
    steps: [
      "Marinate chicken in yogurt and spices for 30 minutes.",
      "Cook marinated chicken in a hot pan until browned.",
      "In another pan, sauté onion, garlic and ginger in butter.",
      "Add tomato puree and simmer for 15 minutes.",
      "Add the chicken and cream, cook for 10 more minutes.",
      "Serve hot with naan or steamed rice.",
    ],
  },
  {
    name: "Margherita Pizza",
    cuisine: "Italian",
    time: "30 min",
    difficulty: "Easy",
    servings: 2,
    image: "/images/pizza.jpg",
    ingredients: [
      "Pizza dough",
      "San Marzano tomatoes",
      "Fresh mozzarella",
      "Fresh basil leaves",
      "Olive oil",
      "Salt",
    ],
    steps: [
      "Preheat oven to 250°C (480°F) with a baking stone inside.",
      "Stretch the dough into a thin round shape.",
      "Crush tomatoes by hand and spread over the dough.",
      "Tear mozzarella and place over the sauce.",
      "Bake for 8-10 minutes until the crust is golden.",
      "Top with fresh basil and a drizzle of olive oil.",
    ],
  },
  {
    name: "Chicken Tacos",
    cuisine: "Mexican",
    time: "35 min",
    difficulty: "Easy",
    servings: 4,
    image: "/images/taco.jpg",
    ingredients: [
      "500g chicken breast",
      "Small corn tortillas",
      "1 lime",
      "Cilantro",
      "White onion",
      "Avocado",
      "Chili powder, cumin",
      "Salsa verde",
    ],
    steps: [
      "Season chicken with chili powder, cumin, salt and lime juice.",
      "Grill or pan-fry the chicken until cooked through.",
      "Let it rest for 5 minutes, then dice into small pieces.",
      "Warm tortillas on a dry skillet.",
      "Assemble tacos with chicken, diced onion, cilantro and avocado.",
      "Top with salsa verde and a squeeze of lime.",
    ],
  },
  {
    name: "Pasta Carbonara",
    cuisine: "Italian",
    time: "20 min",
    difficulty: "Medium",
    servings: 2,
    image: "/images/pasta.jpeg",
    ingredients: [
      "200g spaghetti",
      "100g guanciale or pancetta",
      "2 egg yolks + 1 whole egg",
      "50g pecorino romano",
      "Black pepper",
    ],
    steps: [
      "Boil spaghetti in well-salted water until al dente.",
      "Crisp the guanciale in a pan on medium heat, no oil needed.",
      "Whisk eggs and grated pecorino together in a bowl.",
      "Toss hot pasta into the guanciale pan, remove from heat.",
      "Quickly pour the egg mixture over and toss vigorously.",
      "The residual heat cooks the eggs into a creamy sauce. Serve immediately.",
    ],
  },
  {
    name: "Sushi Rolls",
    cuisine: "Japanese",
    time: "50 min",
    difficulty: "Hard",
    servings: 4,
    image: "/images/sushi.jpeg",
    ingredients: [
      "2 cups sushi rice",
      "Rice vinegar",
      "Nori sheets",
      "Fresh salmon or tuna",
      "Cucumber",
      "Avocado",
      "Soy sauce, wasabi",
    ],
    steps: [
      "Cook sushi rice and season with rice vinegar, sugar and salt.",
      "Place a nori sheet on a bamboo mat, shiny side down.",
      "Spread a thin layer of rice over the nori, leaving 1cm at the top.",
      "Lay your fillings in a line across the center.",
      "Roll tightly using the bamboo mat, sealing the edge with water.",
      "Slice with a wet knife into 6-8 pieces. Serve with soy sauce.",
    ],
  },
  {
    name: "Chocolate Lava Cake",
    cuisine: "French",
    time: "25 min",
    difficulty: "Medium",
    servings: 2,
    image: "/images/lava-cake.jpeg",
    ingredients: [
      "100g dark chocolate",
      "50g butter",
      "2 eggs",
      "2 tbsp sugar",
      "1 tbsp flour",
      "Cocoa powder",
    ],
    steps: [
      "Preheat oven to 200°C. Grease ramekins with butter and cocoa.",
      "Melt chocolate and butter together over low heat.",
      "Whisk eggs and sugar until thick and pale.",
      "Fold in the melted chocolate, then gently fold in the flour.",
      "Pour into ramekins and bake for exactly 12 minutes.",
      "Invert onto plates. The center should be molten when you cut in.",
    ],
  },
];

const cuisines = ["All", "Indian", "Italian", "Mexican", "Japanese", "French"];

export default function RecipesPage() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

  const filtered = filter === "All" ? recipes : recipes.filter((r) => r.cuisine === filter);

  useEffect(() => {
    if (selected !== null && detailsRef.current) {
      setTimeout(() => {
        detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [selected]);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">All Recipes</h1>
      <p className="text-muted-foreground mb-8">
        {filtered.length} recipe{filtered.length !== 1 && "s"} found. Click to see details.
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {cuisines.map((c) => (
          <button
            key={c}
            onClick={() => { setFilter(c); setSelected(null); }}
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

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {filtered.map((recipe) => {
          const idx = recipes.indexOf(recipe);
          const active = selected === idx;
          return (
            <Card
              key={recipe.name}
              onClick={() => setSelected(active ? null : idx)}
              className={`group cursor-pointer transition-all duration-200 overflow-hidden ${
                active ? "ring-2 ring-primary shadow-xl" : "hover:-translate-y-1 hover:shadow-lg"
              }`}
            >
              <div className="h-36 md:h-44 overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4">
                <p className="font-bold mb-1">{recipe.name}</p>
                <p className="text-xs text-muted-foreground">
                  {recipe.time} · {recipe.difficulty} · {recipe.cuisine}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selected !== null && (
        <div ref={detailsRef} className="rounded-2xl border bg-card overflow-hidden shadow-lg scroll-mt-24">
          <div className="relative h-48 md:h-64 overflow-hidden">
            <img
              src={recipes[selected].image}
              alt={recipes[selected].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
            <div className="absolute bottom-5 left-5 md:left-8">
              <h2 className="text-3xl font-black mb-2">{recipes[selected].name}</h2>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-background/80 px-3 py-1 rounded-full">{recipes[selected].time}</span>
                <span className="bg-background/80 px-3 py-1 rounded-full">{recipes[selected].difficulty}</span>
                <span className="bg-background/80 px-3 py-1 rounded-full">{recipes[selected].servings} servings</span>
                <span className="bg-background/80 px-3 py-1 rounded-full">{recipes[selected].cuisine}</span>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-10">
            <Separator className="mb-8" />
            <div className="grid md:grid-cols-5 gap-8">
              <div className="md:col-span-2">
                <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Ingredients</h3>
                <ul className="space-y-2">
                  {recipes[selected].ingredients.map((ing, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm bg-secondary/50 rounded-lg px-3 py-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {ing}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-3">
                <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Steps</h3>
                <ol className="space-y-4">
                  {recipes[selected].steps.map((step, i) => (
                    <li key={i} className="flex gap-3 text-sm">
                      <span className="shrink-0 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      <span className="pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
