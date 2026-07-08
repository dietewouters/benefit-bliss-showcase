import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute top-0 left-0 right-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
          <Link to="/" className="font-display text-xl tracking-wide">
            P<span className="text-accent">·</span>S<span className="text-accent">·</span>B
          </Link>
        </div>
      </header>

      <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="flex items-center gap-4">
          <span className="h-px w-8 bg-accent/50" />
          <span className="text-accent text-sm">✦</span>
          <span className="h-px w-8 bg-accent/50" />
        </div>

        <h1 className="mt-8 font-display text-5xl leading-[0.9] tracking-tight md:text-7xl">
          Philharmonisches
          <br />
          Streichquintett
          <br />
          Berlin
        </h1>

        <p className="mt-8 max-w-md text-muted-foreground leading-relaxed">
          Five principal players from the Berliner Philharmoniker, gathered for evenings of chamber music in support of those in need.
        </p>

        <Link
          to="/keizersberg"
          className="mt-10 inline-block eyebrow border border-foreground px-8 py-4 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
        >
          Keizersberg 2026
        </Link>
      </main>
    </div>
  );
}
