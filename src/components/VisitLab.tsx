import Image from "next/image";

const hours = [
  { days: "Mon — Thu", time: "12:00 — 22:00", highlight: false },
  { days: "Fri — Sat", time: "12:00 — 00:00", highlight: true },
  { days: "Sunday", time: "12:00 — 21:00", highlight: false },
];

export function VisitLab() {
  return (
    <section id="visit" className="bg-poca-lab-bg px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl lg:aspect-auto lg:min-h-[560px]">
          <Image
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80"
            alt="Poca Pizzeria storefront at night"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="font-serif text-3xl leading-snug text-white drop-shadow-lg">
              ПОКА
              <br />
              ПИЦЦЕРИЯ
            </p>
            <p className="mt-2 text-sm text-white/80">+976 9911 2233</p>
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

          <div className="rounded-2xl bg-white p-8 shadow-lg shadow-poca-charcoal/5">
            <h3 className="mb-6 font-serif text-2xl text-poca-charcoal">
              Opening Hours
            </h3>
            <ul className="mb-8 space-y-4">
              {hours.map((row) => (
                <li
                  key={row.days}
                  className="flex items-center justify-between border-b border-poca-charcoal/8 pb-4 last:border-0 last:pb-0"
                >
                  <span className="text-sm font-medium text-poca-charcoal/80">
                    {row.days}
                  </span>
                  <span
                    className={`text-sm font-semibold ${row.highlight ? "text-poca-red" : "text-poca-charcoal"}`}
                  >
                    {row.time}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-poca-charcoal px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-poca-charcoal/90"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden
              >
                <path
                  d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Find Us on Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
