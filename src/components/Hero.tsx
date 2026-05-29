import Image from "next/image";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <Image
        src="/images/hurgelt.jpeg"
        alt="Poca Pizzeria fast delivery scooter outside the restaurant"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-28 pb-24 text-center">
        <div className="relative mb-8 w-full max-w-2xl">
          <h1 className="font-serif text-5xl leading-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Charred
            <br />
            Perfection
          </h1>

         
        </div>

        <div className="relative z-10 mx-auto mb-10 block w-44 rotate-3 border-4 border-white shadow-2xl sm:hidden">
          <div className="relative aspect-square overflow-hidden">
            <Image
              src="/images/pizza-flatlay.png"
              alt="Fresh sourdough pepperoni pizza"
              fill
              className="object-cover object-[center_35%]"
              sizes="176px"
            />
          </div>
        </div>

        <p className="mb-10 max-w-md text-sm leading-relaxed text-white/85 md:text-base">
          Hand-stretched sourdough, fermented for 48 hours and fired at 900°F in
          our wood-burning oven. Every slice tells a story of craft.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
          <a
            href="#menu"
            className="rounded-full bg-poca-red px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-poca-red-dark"
          >
            Explore Menu
          </a>
          <a
            href="#visit"
            className="rounded-full border border-white/80 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10"
          >
            Book a Table
          </a>
        </div>
      </div>

      <a
        href="#menu"
        aria-label="Scroll to menu"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70 transition-colors hover:text-white"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
