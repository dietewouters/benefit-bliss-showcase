import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Keizersberg", to: "/keizersberg" },
  { label: "Pagina 2", to: "/" },
  { label: "Pagina 3", to: "/" },
  { label: "Pagina 4", to: "/" },
];

export function SiteSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  // Only the first NAV entry whose target matches the current path is active,
  // so duplicate placeholder links don't all light up at once.
  const activeIndex = NAV.findIndex((item) => item.to === pathname);

  return (
    <>
      {/* Mobile-only menu button (sidebar is always visible on md+) */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className={`fixed left-4 top-4 z-50 flex items-center gap-2 border border-foreground/20 bg-background/90 px-3 py-2 shadow-md backdrop-blur transition-opacity hover:border-accent hover:text-accent md:hidden ${
          open ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <Menu className="h-4 w-4" />
        <span className="text-xs uppercase tracking-[0.25em]">Menu</span>
      </button>

      {/* Backdrop (mobile only) */}
      {open && (
        <button
          aria-label="Sluit menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar: always visible on md+, slide-in drawer on mobile */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-foreground/10 bg-background px-6 py-8 shadow-xl transition-transform duration-300 md:translate-x-0 md:shadow-none ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Sluit menu"
          className="absolute right-3 top-3 p-2 text-foreground/60 hover:text-accent md:hidden"
        >
          <X className="h-4 w-4" />
        </button>

        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-display text-2xl tracking-wide"
        >
          P<span className="text-accent">·</span>S
          <span className="text-accent">·</span>B
        </Link>
        <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Philharmonisches
          <br />
          Streichquintett Berlin
        </p>

        <div className="my-8 flex items-center gap-3">
          <span className="h-px flex-1 bg-foreground/15" />
          <span className="text-accent text-xs">✦</span>
          <span className="h-px flex-1 bg-foreground/15" />
        </div>

        <nav className="flex flex-col gap-1">
          {NAV.map((item, i) => {
            const active = i === activeIndex;
            return (
              <Link
                key={`${item.label}-${i}`}
                to={item.to}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center gap-3 rounded-sm py-2 pl-3 pr-2 font-display text-lg transition-colors ${
                  active
                    ? "bg-accent/10 font-medium text-accent"
                    : "text-foreground hover:text-accent"
                }`}
              >
                <span
                  className={`h-px transition-all ${
                    active
                      ? "w-8 bg-accent"
                      : "w-4 bg-foreground/30 group-hover:w-8 group-hover:bg-accent"
                  }`}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-8 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Est. Berlin
          <br />
          MMXXIII
        </div>
      </aside>
    </>
  );
}
