import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";

import heroViolin from "@/assets/hero-violin.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { label: "Concert", href: "#concert" },
  { label: "Charities", href: "#charities" },
  { label: "Artists", href: "#artists" },
  { label: "Location", href: "#location" },
  { label: "Tickets", href: "#tickets" },
  { label: "Sponsors", href: "#sponsors" },
];

const GALLERY = [
  { src: gallery1, caption: "Streichquintett — rehearsal, Berlin" },
  { src: gallery2, caption: "In the hands of the cellist" },
  { src: gallery3, caption: "Abdij van Keizersberg, Leuven" },
  { src: gallery4, caption: "Manuscript — Schubert, D. 956" },
  { src: gallery5, caption: "Opening night, 2023 edition" },
];

const CHARITIES = [
  {
    name: "AHVH",
    subtitle: "Vereniging van hemofilie",
    body: "Association supporting people with hemophilia and other bleeding disorders across Belgium.",
  },
  {
    name: "HHT Belgium",
    subtitle: "Rendu-Osler-Weber",
    body: "Advocacy and research for patients living with hereditary hemorrhagic telangiectasia.",
  },
  {
    name: "Centre Médical Malombo",
    subtitle: "DR Congo",
    body: "A rural clinic in the Kivu region providing maternal and pediatric care to underserved communities.",
  },
];

const ARTISTS = [
  { name: "Aylen Pritchin", role: "First violin" },
  { name: "Alessandro Cappone", role: "Second violin" },
  { name: "Naoko Shimizu", role: "Viola" },
  { name: "Bruno Delepelaire", role: "Violoncello" },
  { name: "Esko Laine", role: "Contrabass" },
];

const SPONSORS = [
  { name: "ABN·AMRO MeesPierson", href: "https://www.abnamro.nl" },
  { name: "EightAdvisory", href: "https://www.eight-advisory.com" },
  { name: "Leuven Culture", href: "https://www.leuven.be/cultuur" },
  { name: "Malombo Foundation", href: "#" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <ConcertDates />
      <Charities />
      <Artists />
      <Gallery />
      <Location />
      <Tickets />
      <Sponsors />
      <Footer />
    </div>
  );
}

function Ornament({ className = "" }: { className?: string }) {
  return (
    <span className={`ornament ${className}`} aria-hidden="true">
      <span className="h-px w-8 bg-accent/60" />
      <span className="text-accent text-sm">✦</span>
      <span className="h-px w-8 bg-accent/60" />
    </span>
  );
}

function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <a href="#top" className="font-display text-xl tracking-wide">
          P<span className="text-accent">·</span>S<span className="text-accent">·</span>B
        </a>
        <nav className="hidden gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="eyebrow text-foreground/70 transition-colors hover:text-accent"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#tickets"
          className="eyebrow border border-foreground/40 px-4 py-2 transition-colors hover:border-accent hover:text-accent"
        >
          Tickets
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-[1.05fr_auto] md:px-10">
        {/* Image */}
        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src={heroViolin}
              alt="Violin resting on wood"
              width={1408}
              height={1600}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute left-4 top-6 max-w-xs md:left-8 md:top-10">
            <p className="eyebrow text-primary-foreground/90 leading-relaxed">
              Philharmonisches<br />Streichquintett<br />Berlin
            </p>
          </div>
        </div>

        {/* Vertical title */}
        <div className="flex items-start justify-center md:justify-end">
          <div className="flex items-start gap-6 md:gap-10">
            <div className="hidden md:flex flex-col items-center gap-4 pt-2">
              <span className="text-accent text-sm">✦</span>
              <span className="h-40 w-px bg-accent/50" />
              <span className="text-accent text-sm">✦</span>
              <span className="h-40 w-px bg-accent/50" />
            </div>

            <h1 className="font-display text-5xl leading-[0.9] tracking-tight md:text-[7rem] md:vertical-text md:rotate-180">
              Benefiet<span className="text-accent">·</span>concert
            </h1>

            <div className="hidden md:flex flex-col items-start gap-2 pt-4">
              <p className="eyebrow rotate-180 [writing-mode:vertical-rl] text-foreground/60">
                Corporate sponsor · ABN·AMRO MeesPierson · Eight Advisory
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConcertDates() {
  return (
    <section id="concert" className="border-y border-foreground/10 bg-cream">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-6 py-14 md:grid-cols-3 md:px-10">
        <DateBlock day="13" month="November" time="19:30" />
        <div className="text-center">
          <Ornament className="mb-3" />
          <p className="font-display text-2xl md:text-3xl">Keizersberg</p>
          <p className="mt-1 text-sm text-muted-foreground">Leuven, België</p>
          <Ornament className="mt-3" />
        </div>
        <DateBlock day="15" month="November" time="11:00" align="right" />
      </div>
    </section>
  );
}

function DateBlock({
  day,
  month,
  time,
  align = "left",
}: {
  day: string;
  month: string;
  time: string;
  align?: "left" | "right";
}) {
  return (
    <div className={align === "right" ? "text-center md:text-right" : "text-center md:text-left"}>
      <p className="eyebrow text-accent">
        {day} {month}
      </p>
      <p
        className={`mt-3 flex items-center gap-2 font-display text-2xl ${
          align === "right" ? "md:justify-end" : ""
        } justify-center md:justify-start`}
      >
        <Clock className="h-4 w-4 text-accent" />
        {time}
      </p>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <Ornament className="mb-4" />
      <p className="eyebrow text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl md:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-muted-foreground leading-relaxed">{intro}</p>}
    </div>
  );
}

function Charities() {
  return (
    <section id="charities" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Voor het goede doel"
          title="The charities"
          intro="All net proceeds are shared equally between three organisations working in patient care and rural medicine."
        />
        <div className="grid gap-10 md:grid-cols-3">
          {CHARITIES.map((c) => (
            <article
              key={c.name}
              className="border-t border-foreground/20 pt-8 text-center md:text-left"
            >
              <p className="eyebrow text-accent">{c.subtitle}</p>
              <h3 className="mt-3 font-display text-3xl">{c.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Artists() {
  return (
    <section id="artists" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          eyebrow="The ensemble"
          title="Philharmonisches Streichquintett Berlin"
          intro="Five principal players from the Berliner Philharmoniker, gathered for two evenings of Schubert, Dvořák and Brahms."
        />

        <ul className="divide-y divide-foreground/15 border-y border-foreground/15">
          {ARTISTS.map((a) => (
            <li
              key={a.name}
              className="flex flex-col gap-1 py-6 md:flex-row md:items-baseline md:justify-between"
            >
              <span className="font-display text-2xl md:text-3xl">{a.name}</span>
              <span className="eyebrow text-muted-foreground">{a.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Gallery() {
  const [index, setIndex] = useState(0);
  const total = GALLERY.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    const id = window.setInterval(next, 6000);
    return () => window.clearInterval(id);
  }, [next]);

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader eyebrow="Impressions" title="Moments from the stage" />

        <div className="relative">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-foreground/5">
            {GALLERY.map((g, i) => (
              <img
                key={g.src}
                src={g.src}
                alt={g.caption}
                width={1200}
                height={900}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 md:p-10">
              <p className="eyebrow text-primary-foreground/80">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </p>
              <p className="mt-2 font-display text-2xl text-primary-foreground md:text-3xl">
                {GALLERY[index].caption}
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={prev}
              aria-label="Previous image"
              className="group flex items-center gap-3 eyebrow text-foreground/70 hover:text-accent"
            >
              <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Prev
            </button>
            <div className="flex gap-2">
              {GALLERY.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to image ${i + 1}`}
                  className={`h-px w-10 transition-all ${
                    i === index ? "bg-accent h-[2px]" : "bg-foreground/25"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next image"
              className="group flex items-center gap-3 eyebrow text-foreground/70 hover:text-accent"
            >
              Next
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:px-10">
        <div>
          <Ornament className="mb-4" />
          <p className="eyebrow text-accent">The venue</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Abdij van Keizersberg</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Perched above the old town of Leuven, the Keizersberg Abbey offers a chapel with rare
            acoustic clarity. The programme has been chosen to make the most of its intimate,
            resonant space.
          </p>
          <div className="mt-8 space-y-3 text-sm">
            <p className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-accent" />
              Mechelsestraat 202, 3000 Leuven
            </p>
            <p className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-accent" />
              Doors open 45 minutes before each performance
            </p>
          </div>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={gallery3}
            alt="Concert hall interior"
            width={1200}
            height={900}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function Tickets() {
  return (
    <section id="tickets" className="py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <SectionHeader eyebrow="Info & Tickets" title="Reserve your seat" />
        <p className="text-muted-foreground leading-relaxed">
          Two performances, limited to 220 seats each. Booking is done via our partner page below —
          all proceeds after production costs go directly to the three organisations featured.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <TicketCard tier="Standard" price="€45" note="Free seating" />
          <TicketCard tier="Benefactor" price="€120" note="Reserved seating · reception" featured />
        </div>

        <a
          href="https://www.lsrp.be/keizersberg"
          className="mt-10 inline-block eyebrow border border-foreground px-8 py-4 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
        >
          www.lsrp.be/keizersberg
        </a>
      </div>
    </section>
  );
}

function TicketCard({
  tier,
  price,
  note,
  featured = false,
}: {
  tier: string;
  price: string;
  note: string;
  featured?: boolean;
}) {
  return (
    <div
      className={`border p-8 text-left transition-colors ${
        featured
          ? "border-accent bg-accent/5"
          : "border-foreground/20 hover:border-foreground/40"
      }`}
    >
      <p className="eyebrow text-accent">{tier}</p>
      <p className="mt-4 font-display text-5xl">{price}</p>
      <p className="mt-3 text-sm text-muted-foreground">{note}</p>
    </div>
  );
}

function Sponsors() {
  return (
    <section id="sponsors" className="border-t border-foreground/10 bg-cream py-20">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="text-center">
          <Ornament className="mb-3" />
          <p className="eyebrow text-accent">With the support of</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
          {SPONSORS.map((s) => (
            <div
              key={s}
              className="flex items-center justify-center border border-foreground/15 px-6 py-8 text-center"
            >
              <p className="font-display text-lg tracking-wide">{s}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-foreground/15 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center md:flex-row md:justify-between md:text-left md:px-10">
        <p className="font-display text-lg">Benefietconcert · Keizersberg 2026</p>
        <p className="eyebrow text-muted-foreground">
          © Philharmonisches Streichquintett Berlin
        </p>
      </div>
    </footer>
  );
}
