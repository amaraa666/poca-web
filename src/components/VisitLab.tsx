import Image from "next/image";
import { OpeningHoursCard } from "./OpeningHoursCard";

const hours = [
  { days: "Mon — Fri", time: "10:00 — 22:00", highlight: true },
];

export function VisitLab() {
  return (
    <section id="visit" className="bg-poca-lab-bg px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl lg:aspect-auto lg:min-h-[560px]">
          <Image
            src="/images/hurgelt.jpeg"
            alt="Poca Pizzeria fast delivery scooter outside the restaurant"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="font-serif text-3xl leading-snug text-white drop-shadow-lg">
              ПОКА
              <br />
              ПИЦЦЕРИЯ
            </p>
            <p className="mt-2 text-sm text-white/80">7777-1088</p>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-poca-red">
            The Laboratory
          </p>
          <h2 className="mb-6 font-serif text-4xl text-poca-charcoal md:text-5xl">
            Visit the Lab
          </h2>
          <p className="mb-10 max-w-lg text-sm leading-relaxed text-poca-charcoal/70 md:text-base">
            Our kitchen is a testing ground for sourdough chemistry. Watch the
            dough rise, smell the wood fire, and taste the difference that time
            and temperature make.
          </p>

          <OpeningHoursCard hours={hours} />
        </div>
      </div>
    </section>
  );
}
