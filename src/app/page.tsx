"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

const featured = [
  { name: "Butter Chicken", time: "45 min", tag: "Indian", image: "/images/butter-chicken.jpeg" },
  { name: "Sushi Roll", time: "50 min", tag: "Japanese", image: "/images/sushi.jpeg" },
  { name: "Tacos ", time: "35 min", tag: "Mexican", image: "/images/taco.jpg" },
  { name: "Pasta ", time: "20 min", tag: "Italian", image: "/images/pasta.jpeg" },
  { name: "Margherita Pizza", time: "30 min", tag: "Italian", image: "/images/pizza.jpg" },
  { name: "Lava Cake", time: "25 min", tag: "French", image: "/images/lava-cake.jpeg" },
];

export default function Home() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-orange-100/50 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
                Discover & Cook
              </span>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1] mb-5">
                Recipes that make you
                <span className="text-primary"> hungry</span> just reading them.
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
                Browse through our collection of recipes from around
                the world.
              </p>
              <div className="flex gap-3 mb-10">
                <Link
                  href="/recipes"
                  className={buttonVariants({ size: "lg", className: "rounded-full px-8 font-bold" })}
                >
                  Browse Recipes
                </Link>
                <Link
                  href="/tips"
                  className={buttonVariants({ variant: "outline", size: "lg", className: "rounded-full px-8 font-bold" })}
                >
                  Kitchen Tips
                </Link>
              </div>

              <div className="flex gap-6">
                <div className="text-center">
                  <p className="text-2xl font-black">120+</p>
                  <p className="text-xs text-muted-foreground">Recipes</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-black">15</p>
                  <p className="text-xs text-muted-foreground">Cuisines</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-black">35 min</p>
                  <p className="text-xs text-muted-foreground">Avg Cook Time</p>
                </div>
              </div>
            </div>

            <div className="hidden md:grid grid-cols-2 gap-3">
              {featured.slice(0, 4).map((item, i) => (
                <div
                  key={item.name}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className={`rounded-2xl overflow-hidden border transition-all duration-300 ${hovered === i ? "scale-105 shadow-xl -translate-y-1" : "shadow-sm"
                    }`}
                >
                  <div className="h-28 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`w-full h-full object-cover transition-transform duration-500 ${hovered === i ? "scale-110" : ""}`}
                    />
                  </div>
                  <div className="bg-card p-3">
                    <p className="font-bold text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.time} · {item.tag}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card border-y">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-14">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black">Popular right now</h2>
              <p className="text-sm text-muted-foreground mt-1">Check popular dishes</p>
            </div>
            <Link href="/recipes" className="text-sm font-bold text-primary hover:underline hidden sm:block">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {featured.map((item) => (
              <Link href="/recipes" key={item.name}>
                <Card className="group cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 overflow-hidden">
                  <div className="h-24 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <CardContent className="p-3 text-center">
                    <p className="font-bold text-xs">{item.name}</p>
                    <div className="flex items-center justify-center gap-1.5 mt-1">
                      <span className="text-[10px] text-muted-foreground">{item.time}</span>
                      <span className="text-[10px] bg-secondary px-1.5 py-0.5 rounded-full">{item.tag}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
