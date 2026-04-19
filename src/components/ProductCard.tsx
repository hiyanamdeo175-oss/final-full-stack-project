import { Plus, Minus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cart, useCart } from "@/lib/cart";
import { productImage } from "@/lib/product-images";

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  mrp: number | null;
  unit: string;
  emoji: string;
  image_url?: string | null;
};

export function ProductCard({ product }: { product: Product }) {
  const { items } = useCart();
  const inCart = items.find((i) => i.id === product.id);
  const discount =
    product.mrp && product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;
  const img = productImage(product.image_url);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card p-3 shadow-bento transition hover:-translate-y-0.5 hover:shadow-pop">
      {discount > 0 && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-berry px-2 py-0.5 text-[10px] font-bold text-cream">
          {discount}% OFF
        </span>
      )}
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-gradient-cream"
      >
        {img ? (
          <img
            src={img}
            alt={product.name}
            loading="lazy"
            width={512}
            height={512}
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <span className="text-6xl">{product.emoji}</span>
        )}
      </Link>

      <div className="mt-3 flex flex-1 flex-col">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="line-clamp-2 text-sm font-semibold text-plum hover:text-berry"
        >
          {product.name}
        </Link>
        <p className="mt-0.5 text-xs text-muted-foreground">{product.unit}</p>

        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            <div className="font-display text-base font-bold text-plum">₹{product.price}</div>
            {product.mrp && product.mrp > product.price && (
              <div className="text-[11px] text-muted-foreground line-through">₹{product.mrp}</div>
            )}
          </div>

          {!inCart ? (
            <button
              onClick={() =>
                cart.add({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  emoji: product.emoji,
                  unit: product.unit,
                  image_url: product.image_url ?? null,
                })
              }
              className="rounded-xl border-2 border-berry bg-cream px-3 py-1.5 text-xs font-bold text-berry transition hover:bg-berry hover:text-cream"
            >
              ADD
            </button>
          ) : (
            <div className="flex items-center gap-1 rounded-xl bg-berry text-cream">
              <button
                onClick={() => cart.setQty(product.id, inCart.qty - 1)}
                className="flex h-7 w-7 items-center justify-center"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-5 text-center text-xs font-bold">{inCart.qty}</span>
              <button
                onClick={() => cart.setQty(product.id, inCart.qty + 1)}
                className="flex h-7 w-7 items-center justify-center"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
