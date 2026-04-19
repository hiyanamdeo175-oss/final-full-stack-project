import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard, type Product } from "@/components/ProductCard";
import { productImage } from "@/lib/product-images";
import { Zap, Clock, Sparkles } from "lucide-react";

type Category = {
  id: string;
  name: string;
  slug: string;
  emoji: string;
  color: string;
};

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [cats, prods] = await Promise.all([
        supabase.from("categories").select("*").order("sort_order"),
        supabase
          .from("products")
          .select("id,name,slug,price,mrp,unit,emoji,image_url,is_featured")
          .eq("is_featured", true),
      ]);
      if (cats.data) setCategories(cats.data as Category[]);
      if (prods.data) setFeatured(prods.data as Product[]);
      setLoading(false);
    })();
  }, []);

  const heroImg = productImage("mangoes");
  const dropImg = productImage("paneer");

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      {/* HERO BENTO */}
      <section className="grid gap-3 sm:grid-cols-4 sm:grid-rows-2 sm:gap-4">
        {/* Big hero tile */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-6 shadow-bento sm:col-span-2 sm:row-span-2 sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-plum px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cream">
            <Zap className="h-3 w-3 text-lemon" /> 10-min delivery
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] text-plum sm:text-6xl">
            Bharat ka
            <br />
            kirana, fast.
          </h1>
          <p className="mt-4 max-w-sm text-sm text-plum/80 sm:text-base">
            Fresh fruits, sabzi, dairy, atta-dal and your daily essentials — at your door in 10 minutes.
          </p>
          <Link
            to="/category/$slug"
            params={{ slug: "fruits" }}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-plum px-5 py-3 text-sm font-bold text-cream shadow-pop transition hover:scale-[1.03]"
          >
            Start shopping →
          </Link>
          {heroImg && (
            <img
              src={heroImg}
              alt="Fresh Alphonso mangoes"
              width={512}
              height={512}
              className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 rotate-12 object-contain drop-shadow-2xl sm:h-80 sm:w-80"
            />
          )}
        </div>

        {/* Stat tiles */}
        <div className="rounded-3xl bg-mint p-5 shadow-bento">
          <Clock className="h-5 w-5 text-plum" />
          <div className="mt-3 font-display text-3xl font-bold text-plum">10 min</div>
          <p className="text-xs text-plum/70">avg delivery</p>
        </div>
        <div className="rounded-3xl bg-lemon p-5 shadow-bento">
          <Sparkles className="h-5 w-5 text-plum" />
          <div className="mt-3 font-display text-3xl font-bold text-plum">5,000+</div>
          <p className="text-xs text-plum/70">products</p>
        </div>
        <div className="col-span-2 flex items-center gap-4 overflow-hidden rounded-3xl bg-peach p-5 shadow-bento">
          {dropImg && (
            <img
              src={dropImg}
              alt="Fresh paneer"
              loading="lazy"
              width={512}
              height={512}
              className="h-20 w-20 shrink-0 rounded-2xl object-cover"
            />
          )}
          <div>
            <div className="font-display text-lg font-bold text-plum">Aaj ka deal</div>
            <p className="text-xs text-plum/70">Fresh malai paneer — 17% off</p>
            <Link
              to="/product/$slug"
              params={{ slug: "paneer" }}
              className="mt-2 inline-block text-xs font-bold text-berry hover:underline"
            >
              Grab now →
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mt-12">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold text-plum sm:text-3xl">
            Shop by category
          </h2>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-9">
          {loading
            ? Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square animate-pulse rounded-3xl bg-blush/40"
                />
              ))
            : categories.map((c) => (
                <Link
                  key={c.id}
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  className="group flex aspect-square flex-col items-center justify-center rounded-3xl p-3 text-center shadow-bento transition hover:-translate-y-1"
                  style={{ backgroundColor: c.color }}
                >
                  <span className="text-3xl transition group-hover:scale-110 sm:text-4xl">
                    {c.emoji}
                  </span>
                  <span className="mt-2 text-[11px] font-semibold leading-tight text-plum sm:text-xs">
                    {c.name}
                  </span>
                </Link>
              ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-plum sm:text-3xl">
          Featured today
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-72 animate-pulse rounded-3xl bg-blush/40" />
              ))
            : featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
