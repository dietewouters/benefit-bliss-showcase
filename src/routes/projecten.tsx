import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";

import heroViolin from "@/assets/hero-violin.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery5 from "@/assets/gallery-5.jpg";

export const Route = createFileRoute("/projecten")({
  component: ProjectsOverviewPage,
});

type Project = {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  status: "Aankomend" | "Doorlopend";
  meta?: { icon: "calendar" | "location"; label: string }[];
  to?: string;
  href?: string;
};

const FEATURED = {
  title: "Benefietconcert Keizersberg",
  eyebrow: "Aankomend evenement",
  description:
    "Vijf eerste stemmen van de Berliner Philharmoniker brengen twee avonden Schubert, Dvořák en Brahms in de abdijkapel van Keizersberg. De volledige netto-opbrengst gaat naar hemofiliezorg en landelijke geneeskunde.",
  image: heroViolin,
  dates: "13 & 15 November 2026",
  time: "19:30 · 11:00",
  location: "Abdij van Keizersberg, Leuven",
  to: "/keizersberg",
};

const PROJECTS: Project[] = [
  {
    title: "Steun voor hemofiliezorg",
    eyebrow: "Doorlopend project",
    description:
      "Samen met AHVH en HHT België steunen we patiënten met bloedingsstoornissen — van onderzoek tot dagelijkse begeleiding.",
    image: gallery5,
    status: "Doorlopend",
  },
  {
    title: "Centre Médical Malombo",
    eyebrow: "Landelijke geneeskunde · DR Congo",
    description:
      "Een kliniek in de Kivu-regio die moeder- en kinderzorg biedt aan kwetsbare gemeenschappen, mede gefinancierd door onze concerten.",
    image: gallery3,
    status: "Doorlopend",
  },
];

function Ornament({ className = "" }: { className?: string }) {
  return (
    <span className={`ornament ${className}`} aria-hidden="true">
      <span className="h-px w-8 bg-accent/60" />
      <span className="text-accent text-sm">✦</span>
      <span className="h-px w-8 bg-accent/60" />
    </span>
  );
}

function ProjectsOverviewPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Intro */}
      <section className="px-6 pt-24 pb-14 md:px-10 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <Ornament className="mb-5" />
          <p className="eyebrow text-accent">Overzicht</p>
          <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight md:text-6xl">
            Onze projecten
          </h1>
          <p className="mt-8 mx-auto max-w-xl text-muted-foreground leading-relaxed">
            Elk seizoen brengen we musici en mecenassen samen rond een handvol
            goede doelen. Hieronder vindt u het aankomende evenement en de
            projecten die we het hele jaar door steunen.
          </p>
        </div>
      </section>

      {/* Featured upcoming event */}
      <section className="px-6 pb-8 md:px-10">
        <div className="mx-auto max-w-6xl">
          <Link
            to={FEATURED.to}
            className="group relative block overflow-hidden border border-accent/40 bg-cream"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto">
                <img
                  src={FEATURED.image}
                  alt="Viool op hout"
                  width={1408}
                  height={1600}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute left-5 top-5 inline-flex items-center gap-2 bg-accent px-3 py-1.5 text-accent-foreground">
                  <span className="eyebrow text-[0.65rem]">
                    {FEATURED.eyebrow}
                  </span>
                </span>
              </div>

              <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
                <div>
                  <Ornament className="mb-4" />
                  <h2 className="font-display text-4xl leading-tight md:text-5xl">
                    {FEATURED.title}
                  </h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {FEATURED.description}
                </p>
                <div className="space-y-2.5 border-t border-foreground/15 pt-6 text-sm">
                  <p className="flex items-center gap-3">
                    <CalendarDays className="h-4 w-4 shrink-0 text-accent" />
                    {FEATURED.dates}
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-accent" />
                    {FEATURED.time}
                  </p>
                  <p className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-accent" />
                    {FEATURED.location}
                  </p>
                </div>
                <span className="mt-2 inline-flex items-center gap-3 eyebrow text-foreground transition-colors group-hover:text-accent">
                  Bekijk het concert
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Active projects grid */}
      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-accent">Het hele jaar door</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl">
                Actieve projecten
              </h2>
            </div>
            <span className="hidden h-px flex-1 bg-foreground/15 md:block" />
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="group flex flex-col border border-foreground/15 bg-cream transition-colors hover:border-accent/50"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 bg-background/90 px-3 py-1 eyebrow text-[0.65rem] text-foreground backdrop-blur">
                    {project.status}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="eyebrow text-accent">{project.eyebrow}</p>
                  <h3 className="mt-3 font-display text-2xl md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
