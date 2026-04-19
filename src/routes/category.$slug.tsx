import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard, type Product } from "@/components/ProductCard";

type Category = { id: string; name: string; slug: string; emoji: string; color: string };

export const Route = createFileRoute("/category/$slug")({
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data: cat } = await supabase
        .from("categories")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (!cat) {
        setMissing(true);
        setLoading(false);
        return;
      }
      setCategory(cat as Category);
      const { data: prods } = await supabase
        .from("products")
        .select("id,name,slug,price,mrp,unit,emoji,image_url")
        .eq("category_id", cat.id);
      setProducts((prods ?? []) as Product[]);
      setLoading(false);
    })();
  }, [slug]);

  if (missing) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <div className="text-6xl">🤔</div>
        <h1 className="mt-4 font-display text-3xl font-bold text-plum">Category not found</h1>
        <Link to="/" className="mt-6 inline-block text-sm font-semibold text-berry hover:underline">
          ← Back home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <div
        className="flex items-center gap-4 rounded-3xl p-6 shadow-bento sm:p-8"
        style={{ backgroundColor: category?.color ?? "#f8c8d8" }}
      >
        <div className="text-5xl sm:text-6xl">{category?.emoji ?? "🛒"}</div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-plum/70">Category</p>
          <h1 className="font-display text-3xl font-bold text-plum sm:text-4xl">
            {category?.name ?? "Loading…"}
          </h1>
          <p className="mt-1 text-sm text-plum/80">{products.length} items available</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-72 animate-pulse rounded-3xl bg-blush/40" />
            ))
          : products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
