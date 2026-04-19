export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-blush/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-berry shadow-pop">
              <span className="text-lg">🍓</span>
            </div>
            <span className="font-display text-lg font-bold text-plum">berryfresh</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Groceries to your door in 10 minutes. Fresh, fast, and friendly.
          </p>
        </div>
        {[
          { title: "Shop", links: ["Fruits", "Vegetables", "Dairy", "Snacks"] },
          { title: "Company", links: ["About", "Careers", "Press", "Blog"] },
          { title: "Help", links: ["Contact", "FAQ", "Returns", "Terms"] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="font-display text-sm font-bold text-plum">{col.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {col.links.map((l) => (
                <li key={l} className="cursor-pointer hover:text-berry">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} berryfresh — A demo storefront
      </div>
    </footer>
  );
}
