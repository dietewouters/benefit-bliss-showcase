import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Keizersberg", to: "/keizersberg" },
  { label: "Ensemble", to: "/" },
  { label: "Repertoire", to: "/" },
  { label: "Contact", to: "/" },
];

export function SiteSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed left-4 top-4 z-50 grid h-10 w-10 place-items-center border border-foreground/20 bg-background md:hidden"
        aria-label="Toggle menu"
      >
        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      {/* Backdrop mobile */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-foreground/20 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-foreground/10 bg-background px-6 py-8 transition-transform md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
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
            const active = pathname === item.to;
            return (
              <Link
                key={`${item.label}-${i}`}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`group flex items-center gap-3 py-2 font-display text-lg transition-colors ${
                  active ? "text-accent" : "text-foreground hover:text-accent"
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
