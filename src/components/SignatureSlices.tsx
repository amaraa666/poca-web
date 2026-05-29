"use client";

import Image from "next/image";
import { useState } from "react";
import { Logo } from "./Logo";

const pizzas = [
  {
    name: "Margherita",
    description:
      "Tomato sauce, Parmigiano Reggiano, basil, mozzarella, and extra virgin olive oil.",
    price: 18,
    image: "/images/menu/margherita.png",
  },
  {
    name: "Pepperoni",
    description:
      "Tomato sauce, Parmigiano Reggiano, mozzarella, and cup-and-char pepperoni.",
    price: 22,
    image: "/images/menu/pepperoni.png",
  },
  {
    name: "Prosciutto",
    description:
      "Tomato sauce, mozzarella, rocket, prosciutto, cherry tomato, Parmigiano Reggiano, and EV olive oil.",
    price: 24,
    image: "/images/menu/prosciutto.png",
  },
  {
    name: "Ventricina",
    description:
      "Tomato sauce, Parmigiano Reggiano, mozzarella, ventricina, 'nduja, and fresh chilli.",
    price: 23,
    image: "/images/menu/ventricina.png",
  },
  {
    name: "Vegetariana",
    description:
      "Tomato sauce, Parmigiano Reggiano, basil, mozzarella, peppers, mushroom, artichokes, black olives, and EV olive oil.",
    price: 21,
    image: "/images/menu/vegetariana.png",
  },
  {
    name: "Mortadella & Mushroom",
    description:
      "Parmigiano Reggiano, mozzarella, mixed mushrooms, mortadella, pistachio, and EV olive oil.",
    price: 25,
    image: "/images/menu/mortadella-mushroom.png",
  },
  {
    name: "Napoli",
    description:
      "Tomato sauce, mozzarella, anchovies, capers, garlic, Taggiasca olives, oregano, and EV olive oil.",
    price: 22,
    image: "/images/menu/napoli.png",
  },
];

export function SignatureSlices() {
  const [active, setActive] = useState(0);
  const pizza = pizzas[active];

  const prev = () => setActive((i) => (i === 0 ? pizzas.length - 1 : i - 1));
  const next = () => setActive((i) => (i === pizzas.length - 1 ? 0 : i + 1));

  return (
    <section id="menu" className="bg-poca-cream px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-poca-red">
            The Daily Slate
          </p>
          <h2 className="font-serif text-4xl text-poca-charcoal md:text-5xl">
            Our Signature Slices
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
          <div className="relative min-h-[380px] overflow-hidden rounded-2xl lg:col-span-2 lg:row-span-2 lg:min-h-[520px]">
            <Image
              key={pizza.image}
              src={pizza.image}
              alt={pizza.name}
              fill
              className="object-cover object-center transition-opacity duration-500"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <button
              type="button"
              onClick={next}
              aria-label="Next pizza"
              className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8">
              <h3 className="mb-2 font-serif text-2xl text-white md:text-3xl">
                {pizza.name}
              </h3>
              <p className="mb-5 max-w-lg text-sm leading-relaxed text-white/85">
                {pizza.description}
              </p>
              <div className="flex items-center gap-4">
                <span className="font-serif text-2xl text-white">${pizza.price}</span>
                <button
                  type="button"
                  className="rounded-full bg-poca-red px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-poca-red-dark"
                >
                  Add to Order
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {pizzas.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-label={`Show ${item.name}`}
                    onClick={() => setActive(i)}
                    className={`h-1.5 rounded-full transition-all ${i === active ? "w-8 bg-white" : "w-3 bg-white/40"}`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={prev}
              aria-label="Previous pizza"
              className="absolute left-4 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30 sm:flex"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="flex min-h-[200px] items-center justify-center rounded-2xl bg-poca-yellow p-8 lg:min-h-0">
            <Logo variant="bold" className="text-center" />
          </div>

          <div className="relative min-h-[200px] overflow-hidden rounded-2xl lg:min-h-0">
            <Image
              src={pizzas[(active + 1) % pizzas.length].image}
              alt={pizzas[(active + 1) % pizzas.length].name}
              fill
              className="object-cover object-center transition-opacity duration-500"
              sizes="400px"
            />
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#pizza-picker"
            className="rounded-full border-2 border-poca-red px-10 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-poca-red transition-colors hover:bg-poca-red hover:text-white"
          >
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}
