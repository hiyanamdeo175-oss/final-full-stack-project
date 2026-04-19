import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="max-w-md text-center">
        <div className="mb-4 text-7xl">🍓</div>
        <h1 className="font-display text-6xl font-bold text-plum">404</h1>
        <h2 className="mt-3 text-xl font-semibold text-plum">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for got delivered to the wrong address.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-2xl bg-berry px-5 py-2.5 text-sm font-semibold text-cream shadow-pop transition hover:scale-[1.03]"
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "berryfresh — Groceries in 10 minutes" },
      {
        name: "description",
        content: "Order fresh fruits, vegetables, dairy and daily essentials. Delivered in 10 minutes.",
      },
      { property: "og:title", content: "berryfresh — Groceries in 10 minutes" },
      {
        property: "og:description",
        content: "Order fresh fruits, vegetables, dairy and daily essentials. Delivered in 10 minutes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
