import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <div className="flex items-center gap-4">
        <span className="h-px w-10 bg-accent/50" />
        <span className="text-accent text-sm">✦</span>
        <span className="h-px w-10 bg-accent/50" />
      </div>

      <p className="eyebrow mt-8 text-muted-foreground">Anno MMXXIII</p>

      <h1 className="mt-6 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
        Philharmonisches
        <br />
        Streichquintett
        <br />
        <span className="italic text-accent">Berlin</span>
      </h1>

      <p className="mt-10 max-w-lg text-muted-foreground leading-relaxed">
        Vijf eerste stemmen van de Berliner Philharmoniker — nu en dan
        samengebracht voor avonden van kamermuziek ten voordele van wie hulp
        nodig heeft.
      </p>

      <div className="ornament mt-14" />
    </main>
  );
}
