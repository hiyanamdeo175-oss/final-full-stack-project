import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { cart, useCart } from "@/lib/cart";
import { productImage } from "@/lib/product-images";
import { Plus, Minus, Clock, Truck, ShieldCheck } from "lucide-react";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  mrp: number | null;
  unit: string;
  emoji: string;
  stock: number;
  image_url: string | null;
};

export const Route = createFileRoute("/product/$slug")({
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { items } = useCart();

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase
        .from("products")
        .select("id,name,slug,description,price,mrp,unit,emoji,stock,image_url")
        .eq("slug", slug)
        .maybeSingle();
      setProduct(data as Product | null);
      setLoading(false);
    })();
  }, [slug]);

  if (loading) {
    return <div className="mx-auto max-w-5xl p-8 text-center text-muted-foreground">Loading…</div>;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <div className="text-6xl">🫥</div>
        <h1 className="mt-4 font-display text-3xl font-bold text-plum">Product not found</h1>
        <Link to="/" className="mt-6 inline-block text-sm font-semibold text-berry hover:underline">
          ← Back home
        </Link>
      </div>
    );
  }

  const inCart = items.find((i) => i.id === product.id);
  const discount =
    product.mrp && product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;
  const img = productImage(product.image_url);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link to="/" className="text-xs font-semibold text-muted-foreground hover:text-berry">
        ← Back to home
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-gradient-hero shadow-bento">
          {img ? (
            <img
              src={img}
              alt={product.name}
              width={512}
              height={512}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-[200px]">{product.emoji}</span>
          )}
        </div>

        <div>
          {discount > 0 && (
            <span className="inline-block rounded-full bg-berry px-3 py-1 text-xs font-bold text-cream">
              {discount}% OFF
            </span>
          )}
          <h1 className="mt-3 font-display text-3xl font-bold text-plum sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{product.unit}</p>

          <div className="mt-5 flex items-end gap-3">
            <span className="font-display text-4xl font-bold text-plum">₹{product.price}</span>
            {product.mrp && product.mrp > product.price && (
              <span className="text-lg text-muted-foreground line-through">₹{product.mrp}</span>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-plum/80">
            {product.description ?? "Fresh and hand-picked, delivered in 10 minutes."}
          </p>

          <div className="mt-7">
            {!inCart ? (
              <button
                onClick={() =>
                  cart.add({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    emoji: product.emoji,
                    unit: product.unit,
                    image_url: product.image_url,
                  })
                }
                className="w-full rounded-2xl bg-berry py-4 font-display text-base font-bold text-cream shadow-pop transition hover:scale-[1.01] sm:w-auto sm:px-12"
              >
                Add to cart
              </button>
            ) : (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 rounded-2xl bg-berry text-cream">
                  <button
                    onClick={() => cart.setQty(product.id, inCart.qty - 1)}
                    className="flex h-12 w-12 items-center justify-center"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-8 text-center font-bold">{inCart.qty}</span>
                  <button
                    onClick={() => cart.setQty(product.id, inCart.qty + 1)}
                    className="flex h-12 w-12 items-center justify-center"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Link
                  to="/cart"
                  className="rounded-2xl bg-plum px-6 py-3 font-display text-sm font-bold text-cream shadow-pop"
                >
                  View cart →
                </Link>
              </div>
            )}
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { Icon: Clock, label: "10 min delivery" },
              { Icon: Truck, label: "Free over ₹199" },
              { Icon: ShieldCheck, label: "100% fresh" },
            ].map(({ Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1 rounded-2xl bg-blush/40 p-3 text-center"
              >
                <Icon className="h-4 w-4 text-berry" />
                <span className="text-[11px] font-semibold text-plum">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
