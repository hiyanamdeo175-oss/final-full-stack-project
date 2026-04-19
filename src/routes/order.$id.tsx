import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Clock } from "lucide-react";

export const Route = createFileRoute("/order/$id")({
  component: OrderConfirmation,
});

function OrderConfirmation() {
  const { id } = Route.useParams();
  const shortId = id.slice(0, 8).toUpperCase();

  return (
    <div className="mx-auto max-w-xl px-6 py-16 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-mint shadow-pop">
        <Check className="h-10 w-10 text-plum" strokeWidth={3} />
      </div>
      <h1 className="mt-6 font-display text-3xl font-bold text-plum sm:text-4xl">
        Order placed! 🎉
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Thanks for shopping with berryfresh. Your goodies are on the way.
      </p>

      <div className="mt-8 rounded-3xl border border-border/60 bg-card p-6 text-left shadow-bento">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-plum/60">
              Order ID
            </p>
            <p className="font-display text-lg font-bold text-plum">#{shortId}</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-lemon px-3 py-1.5 text-xs font-bold text-plum">
            <Clock className="h-3.5 w-3.5" />
            ETA 10 min
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {[
            { label: "Order placed", done: true },
            { label: "Picking your items", done: false },
            { label: "Out for delivery", done: false },
            { label: "Delivered", done: false },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-3">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                  step.done ? "bg-berry text-cream" : "bg-blush text-plum/50"
                }`}
              >
                {step.done ? "✓" : i + 1}
              </div>
              <span
                className={`text-sm ${
                  step.done ? "font-semibold text-plum" : "text-muted-foreground"
                }`}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Link
        to="/"
        className="mt-8 inline-flex rounded-2xl bg-plum px-6 py-3 font-display text-sm font-bold text-cream shadow-pop transition hover:scale-[1.03]"
      >
        Continue shopping
      </Link>
    </div>
  );
}
