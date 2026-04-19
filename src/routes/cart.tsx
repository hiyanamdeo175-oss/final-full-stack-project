import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Minus, Trash2 } from "lucide-react";
import { cart, useCart } from "@/lib/cart";
import { productImage } from "@/lib/product-images";

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const { items, subtotal, count } = useCart();
  const deliveryFee = subtotal === 0 || subtotal >= 199 ? 0 : 25;
  const total = subtotal + deliveryFee;

  if (count === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <div className="text-7xl">🛍️</div>
        <h1 className="mt-4 font-display text-3xl font-bold text-plum">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Add some fresh goodies — they'll be at your door in 10 minutes.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-2xl bg-berry px-6 py-3 text-sm font-bold text-cream shadow-pop transition hover:scale-[1.03]"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-plum sm:text-4xl">Your cart</h1>
      <p className="text-sm text-muted-foreground">{count} items</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-3xl border border-border/60 bg-card p-4 shadow-bento"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-cream text-3xl">
                {productImage(item.image_url) ? (
                  <img
                    src={productImage(item.image_url)!}
                    alt={item.name}
                    loading="lazy"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  item.emoji
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-plum">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.unit}</p>
                <p className="mt-1 font-display text-sm font-bold text-plum">₹{item.price}</p>
              </div>

              <div className="flex items-center gap-1 rounded-xl bg-berry text-cream">
                <button
                  onClick={() => cart.setQty(item.id, item.qty - 1)}
                  className="flex h-8 w-8 items-center justify-center"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="min-w-6 text-center text-sm font-bold">{item.qty}</span>
                <button
                  onClick={() => cart.setQty(item.id, item.qty + 1)}
                  className="flex h-8 w-8 items-center justify-center"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>

              <div className="hidden w-20 text-right font-display font-bold text-plum sm:block">
                ₹{item.price * item.qty}
              </div>

              <button
                onClick={() => cart.remove(item.id)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-blush/60 hover:text-berry"
                aria-label="Remove"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-3xl border border-border/60 bg-card p-6 shadow-bento lg:sticky lg:top-24">
          <h2 className="font-display text-lg font-bold text-plum">Bill summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="font-semibold text-plum">₹{subtotal}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Delivery fee</dt>
              <dd className="font-semibold text-plum">
                {deliveryFee === 0 ? (
                  <span className="text-mint-foreground" style={{ color: "oklch(0.45 0.15 165)" }}>
                    FREE
                  </span>
                ) : (
                  `₹${deliveryFee}`
                )}
              </dd>
            </div>
            {subtotal < 199 && (
              <p className="rounded-xl bg-lemon/60 p-2.5 text-[11px] font-semibold text-plum">
                Add ₹{199 - subtotal} more for free delivery
              </p>
            )}
            <div className="mt-3 flex justify-between border-t border-border/60 pt-3 font-display text-lg font-bold text-plum">
              <dt>Total</dt>
              <dd>₹{total}</dd>
            </div>
          </dl>
          <Link
            to="/checkout"
            className="mt-6 block rounded-2xl bg-berry py-3.5 text-center font-display text-sm font-bold text-cream shadow-pop transition hover:scale-[1.02]"
          >
            Proceed to checkout →
          </Link>
        </aside>
      </div>
    </div>
  );
}
