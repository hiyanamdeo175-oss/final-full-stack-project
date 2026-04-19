import { Link } from "@tanstack/react-router";
import { ShoppingBag, Search, MapPin, Zap } from "lucide-react";
import { useCart } from "@/lib/cart";

export function Header() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-berry shadow-pop">
            <span className="text-lg">🍓</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold text-plum">berryfresh</span>
            <span className="hidden text-[10px] font-medium uppercase tracking-wider text-berry sm:block">
              <Zap className="mr-0.5 inline h-2.5 w-2.5" /> 10-min delivery
            </span>
          </div>
        </Link>

        <button className="hidden items-center gap-2 rounded-2xl border border-border/70 bg-card px-3 py-2 text-left text-xs shadow-soft transition hover:border-berry/40 md:flex">
          <MapPin className="h-3.5 w-3.5 text-berry" />
          <div>
            <div className="font-semibold text-plum">Delivering to Home</div>
            <div className="text-muted-foreground">221B Baker Street</div>
          </div>
        </button>

        <div className="relative ml-auto hidden flex-1 max-w-md sm:block">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search for milk, mangoes, chips…"
            className="w-full rounded-2xl border border-border/70 bg-card py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-berry/60 focus:ring-2 focus:ring-berry/20"
          />
        </div>

        <Link
          to="/cart"
          className="relative ml-auto flex items-center gap-2 rounded-2xl bg-plum px-4 py-2.5 text-sm font-semibold text-cream shadow-pop transition hover:scale-[1.03] sm:ml-0"
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="hidden sm:inline">Cart</span>
          {count > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-lemon px-1.5 text-[11px] font-bold text-plum">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
