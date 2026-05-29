"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SLICE_COUNT = 8;
const SLICE_ANGLE = 360 / SLICE_COUNT;
const SLICE_GAP = 1.25;
const INNER_RADIUS = 7;
const OUTER_RADIUS = 48;
const CENTER = 50;

type PizzaItem = {
  category: string;
  name: string;
  price: number;
  ingredients: string[];
  image: string;
};

const pizzas: PizzaItem[] = [
  {
    category: "Traditional",
    name: "Margherita Vera",
    price: 18,
    image: "/images/pizza-capricciosa.png",
    ingredients: [
      "San Marzano DOP",
      "Buffalo Mozzarella",
      "Fresh Basil",
      "EVOO",
    ],
  },
  {
    category: "Signature",
    name: "Charred Pepperoni",
    price: 22,
    image: "/images/pizza-capricciosa.png",
    ingredients: [
      "Cup-and-Char Pepperoni",
      "Aged Mozzarella",
      "Tomato Sauce",
      "Hot Honey Drizzle",
    ],
  },
  {
    category: "Classic",
    name: "Prosciutto & Arugula",
    price: 24,
    image: "/images/pizza-capricciosa.png",
    ingredients: [
      "Prosciutto di Parma",
      "Wild Arugula",
      "Shaved Parmesan",
      "EVOO",
    ],
  },
  {
    category: "Vegetarian",
    name: "Wild Mushroom",
    price: 21,
    image: "/images/pizza-capricciosa.png",
    ingredients: [
      "Roasted Mushrooms",
      "Taleggio",
      "Fresh Thyme",
      "White Truffle Oil",
    ],
  },
  {
    category: "Spicy",
    name: "Diavola",
    price: 20,
    image: "/images/pizza-capricciosa.png",
    ingredients: [
      "Spicy Salami",
      "Calabrian Chili",
      "Smoked Mozzarella",
      "Tomato Sauce",
    ],
  },
  {
    category: "Cheese",
    name: "Quattro Formaggi",
    price: 23,
    image: "/images/pizza-capricciosa.png",
    ingredients: ["Mozzarella", "Gorgonzola", "Fontina", "Parmesan"],
  },
  {
    category: "Vegan",
    name: "Marinara",
    price: 16,
    image: "/images/pizza-capricciosa.png",
    ingredients: [
      "San Marzano DOP",
      "Roasted Garlic",
      "Fresh Oregano",
      "EVOO",
    ],
  },
  {
    category: "Traditional",
    name: "Capricciosa",
    price: 22,
    image: "/images/pizza-capricciosa.png",
    ingredients: ["Ham", "Artichokes", "Black Olives", "Mushrooms"],
  },
];

function roundCoord(value: number) {
  return Number(value.toFixed(2));
}

function polar(angleDeg: number, radius: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: roundCoord(CENTER + radius * Math.cos(rad)),
    y: roundCoord(CENTER + radius * Math.sin(rad)),
  };
}

function pizzaSlicePath(index: number) {
  const mid = index * SLICE_ANGLE;
  const start = mid - SLICE_ANGLE / 2 + SLICE_GAP / 2;
  const end = mid + SLICE_ANGLE / 2 - SLICE_GAP / 2;
  const sweep = end - start;

  const innerStart = polar(start, INNER_RADIUS);
  const outerStart = polar(start, OUTER_RADIUS);
  const outerEnd = polar(end, OUTER_RADIUS);
  const innerEnd = polar(end, INNER_RADIUS);

  const largeArc = sweep > 180 ? 1 : 0;

  return [
    `M ${innerStart.x} ${innerStart.y}`,
    `L ${outerStart.x} ${outerStart.y}`,
    `A ${OUTER_RADIUS} ${OUTER_RADIUS} 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${INNER_RADIUS} ${INNER_RADIUS} 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y}`,
    "Z",
  ].join(" ");
}

function sliceOffset(index: number, distance: number) {
  const angle = ((index * SLICE_ANGLE - 90) * Math.PI) / 180;
  return {
    x: roundCoord(Math.cos(angle) * distance),
    y: roundCoord(Math.sin(angle) * distance),
  };
}

const SLICE_PATHS = Array.from({ length: SLICE_COUNT }, (_, index) =>
  pizzaSlicePath(index),
);

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
      className="mt-0.5 shrink-0 text-poca-green"
    >
      <circle cx="7" cy="7" r="7" fill="currentColor" fillOpacity="0.15" />
      <path
        d="M4.5 7l2 2 3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PizzaWheel({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (index: number) => void;
}) {
  const sliceOrder = [
    ...pizzas.map((_, i) => i).filter((i) => i !== selected),
    selected,
  ];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/plate.png"
          alt=""
          fill
          className="object-contain"
          sizes="(max-width: 1024px) 90vw, 512px"
          priority
        />
      </div>

      <div className="absolute inset-[14%]">
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full overflow-visible"
          aria-label="Choose a pizza slice"
        >
          <defs>
            {pizzas.map((item, index) => (
              <clipPath key={item.name} id={`pizza-slice-${index}`}>
                <path d={SLICE_PATHS[index]} />
              </clipPath>
            ))}
          </defs>

          {sliceOrder.map((index) => {
            const item = pizzas[index];
            const isSelected = selected === index;
            const offset = isSelected ? sliceOffset(index, 5.5) : { x: 0, y: 0 };

            return (
              <g
                key={item.name}
                role="button"
                tabIndex={0}
                aria-label={`Select ${item.name}`}
                aria-pressed={isSelected}
                transform={`translate(${offset.x} ${offset.y})`}
                className="cursor-pointer outline-none focus-visible:opacity-90"
                style={{
                  filter: isSelected
                    ? "drop-shadow(0 4px 8px rgba(0,0,0,0.35))"
                    : undefined,
                  transition: "transform 0.5s ease-out",
                }}
                onClick={() => onSelect(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(index);
                  }
                }}
              >
                <image
                  href={item.image}
                  x="0"
                  y="0"
                  width="100"
                  height="100"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath={`url(#pizza-slice-${index})`}
                />
                <path
                  d={SLICE_PATHS[index]}
                  fill="transparent"
                  stroke={
                    isSelected ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.12)"
                  }
                  strokeWidth={isSelected ? "0.35" : "0.2"}
                />
              </g>
            );
          })}

          <circle
            cx={CENTER}
            cy={CENTER}
            r={INNER_RADIUS - 0.5}
            fill="#f4f1eb"
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="0.2"
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r="2.2"
            fill="#c41e3a"
            stroke="white"
            strokeWidth="0.35"
          />
        </svg>
      </div>
    </div>
  );
}

function PickSliceHint() {
  return (
    <div className="animate-bounce-hint mb-5 flex flex-col items-center gap-2 text-poca-red">
      <p className="text-xs font-semibold uppercase tracking-[0.25em]">
        Pick a slice
      </p>
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function PizzaPicker() {
  const [selected, setSelected] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [hasPicked, setHasPicked] = useState(false);
  const pizza = pizzas[selected];

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSelect = (index: number) => {
    setSelected(index);
    setHasPicked(true);
  };

  return (
    <section
      id="pizza-picker"
      className="border-t border-poca-charcoal/5 bg-poca-cream px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-poca-red">
            Your Perfect Pie
          </p>
          <h2 className="font-serif text-4xl text-poca-charcoal md:text-5xl">
            Pick Your Slice
          </h2>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col items-center">
            {!hasPicked && <PickSliceHint />}
            {mounted ? (
              <PizzaWheel selected={selected} onSelect={handleSelect} />
            ) : (
              <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src="/images/plate.png"
                    alt=""
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 90vw, 512px"
                    priority
                  />
                </div>
              </div>
            )}
          </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="flex flex-row items-start gap-4 sm:gap-6 lg:gap-10">
            <div className="min-w-0 flex-1">
              <p
                key={`cat-${selected}`}
                className="animate-fade-in mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-poca-green"
              >
                {pizza.category}
              </p>
              <h2
                key={`name-${selected}`}
                className="animate-fade-in font-serif text-3xl text-poca-charcoal md:text-4xl lg:text-5xl"
              >
                {pizza.name}
              </h2>
              <p
                key={`price-${selected}`}
                className="animate-fade-in mt-3 font-serif text-2xl text-poca-red lg:text-3xl"
              >
                ${pizza.price}
              </p>

              <div className="mt-8">
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-poca-charcoal/45">
                  Artisanal Ingredients
                </p>
                <ul key={`ing-${selected}`} className="animate-fade-in space-y-3">
                  {pizza.ingredients.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-poca-charcoal/75"
                    >
                      <CheckIcon />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  className="rounded-full bg-poca-red px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-poca-red-dark lg:px-8 lg:py-3.5"
                >
                  Add to Order
                </button>
                <button
                  type="button"
                  className="rounded-full border border-poca-charcoal/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-poca-charcoal transition-colors hover:border-poca-charcoal/40 hover:bg-white/50 lg:px-8 lg:py-3.5"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
