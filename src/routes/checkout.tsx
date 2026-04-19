import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { cart, useCart } from "@/lib/cart";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, count } = useCart();
  const deliveryFee = subtotal === 0 || subtotal >= 199 ? 0 : 25;
  const total = subtotal + deliveryFee;

  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (count === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 py-20 text-center">
        <div className="text-6xl">🛍️</div>
        <h1 className="mt-4 font-display text-2xl font-bold text-plum">
          Nothing to checkout
        </h1>
        <Link to="/" className="mt-4 inline-block text-sm font-semibold text-berry hover:underline">
          ← Back to shopping
        </Link>
      </div>
    );
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (form.name.trim().length === 0) return setError("Please enter your name");
    if (form.phone.trim().length < 7) return setError("Please enter a valid phone");
    if (form.address.trim().length < 6) return setError("Please enter a delivery address");

    setSubmitting(true);
    const { data, error } = await supabase
      .from("orders")
      .insert([
        {
          customer_name: form.name.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          items: items as unknown as Json,
          subtotal,
          delivery_fee: deliveryFee,
          total,
        },
      ])
      .select("id")
      .single();

    setSubmitting(false);

    if (error || !data) {
      setError(error?.message ?? "Could not place order. Please try again.");
      return;
    }

    cart.clear();
    navigate({ to: "/order/$id", params: { id: data.id } });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-plum sm:text-4xl">Checkout</h1>

      <form onSubmit={placeOrder} className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5 rounded-3xl border border-border/60 bg-card p-6 shadow-bento">
          <h2 className="font-display text-lg font-bold text-plum">Delivery details</h2>

          <Field
            label="Full name"
            value={form.name}
            onChange={(v) => setForm({ ...form, name: v })}
            placeholder="Jane Doe"
          />
          <Field
            label="Phone"
            value={form.phone}
            onChange={(v) => setForm({ ...form, phone: v })}
            placeholder="9876543210"
            type="tel"
          />
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-plum/60">
              Delivery address
            </label>
            <textarea
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              rows={3}
              placeholder="Flat / building / area / city"
              className="mt-1.5 w-full rounded-2xl border border-border/70 bg-cream px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-berry/60 focus:ring-2 focus:ring-berry/20"
            />
          </div>

          <div className="rounded-2xl bg-blush/40 p-4">
            <p className="text-xs font-semibold text-plum">💳 Payment method</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Cash on delivery (this is a demo — no payment is taken)
            </p>
          </div>

          {error && (
            <p className="rounded-xl bg-destructive/10 px-4 py-2.5 text-sm font-medium text-destructive">
              {error}
            </p>
          )}
        </div>

        <aside className="h-fit rounded-3xl border border-border/60 bg-card p-6 shadow-bento lg:sticky lg:top-24">
          <h2 className="font-display text-lg font-bold text-plum">Your order</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map((it) => (
              <li key={it.id} className="flex items-center justify-between gap-2">
                <span className="truncate text-plum/80">
                  <span className="mr-1">{it.emoji}</span>
                  {it.name} × {it.qty}
                </span>
                <span className="font-semibold text-plum">₹{it.price * it.qty}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-border/60 pt-4 text-sm">
            <Row label="Subtotal" value={`₹${subtotal}`} />
            <Row label="Delivery" value={deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`} />
            <div className="mt-2 flex justify-between border-t border-border/60 pt-3 font-display text-lg font-bold text-plum">
              <dt>Total</dt>
              <dd>₹{total}</dd>
            </div>
          </dl>
          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full rounded-2xl bg-berry py-3.5 font-display text-sm font-bold text-cream shadow-pop transition hover:scale-[1.02] disabled:opacity-60"
          >
            {submitting ? "Placing order…" : `Place order · ₹${total}`}
          </button>
        </aside>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-plum/60">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-2xl border border-border/70 bg-cream px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-berry/60 focus:ring-2 focus:ring-berry/20"
      />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold text-plum">{value}</dd>
    </div>
  );
}
