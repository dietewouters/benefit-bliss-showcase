import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Keizersberg", to: "/keizersberg" },
  { label: "Page 2", to: "/" },
  { label: "Page 3", to: "/" },
  { label: "Page 4", to: "/" },
];

export function SiteSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <div
      className="fixed inset-y-0 left-0 z-40"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Hover trigger strip — always visible, subtle */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open menu"
        className={`absolute inset-y-0 left-0 flex w-6 flex-col items-center justify-center gap-1.5 border-r border-foreground/10 bg-background/70 backdrop-blur transition-opacity ${
          open ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="h-px w-3 bg-foreground/50" />
        <span className="h-px w-3 bg-foreground/50" />
        <span className="h-px w-3 bg-foreground/50" />
      </button>

      {/* Sliding panel */}
      <aside
        className={`h-full w-60 flex flex-col border-r border-foreground/10 bg-background px-6 py-8 shadow-xl transition-transform duration-300 ${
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
    </div>
  );
}
