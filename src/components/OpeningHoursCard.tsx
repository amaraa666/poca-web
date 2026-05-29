"use client";

import { useEffect, useState } from "react";

type HourRow = {
  days: string;
  time: string;
  highlight?: boolean;
};

const DAY_MAP: Record<string, number> = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6,
};

function parseTime(value: string) {
  const [hours, minutes] = value.trim().split(":").map(Number);
  return hours * 60 + minutes;
}

function expandDays(daysLabel: string) {
  const normalized = daysLabel.toLowerCase().replace(/—/g, "-").trim();

  if (!normalized.includes("-")) {
    const key = normalized.slice(0, 3);
    return DAY_MAP[key] !== undefined ? [DAY_MAP[key]] : [];
  }

  const [startLabel, endLabel] = normalized.split("-").map((part) => part.trim());
  const start = DAY_MAP[startLabel.slice(0, 3)];
  const end = DAY_MAP[endLabel.slice(0, 3)];

  if (start === undefined || end === undefined) return [];

  const days: number[] = [];
  for (let day = start; day <= end; day += 1) {
    days.push(day);
  }
  return days;
}

function isRestaurantOpen(hours: HourRow[], now = new Date()) {
  const currentDay = now.getDay();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  return hours.some((row) => {
    const [openTime, closeTime] = row.time.split("—").map((part) => parseTime(part));
    const days = expandDays(row.days);

    return (
      days.includes(currentDay) &&
      currentMinutes >= openTime &&
      currentMinutes < closeTime
    );
  });
}

export function OpeningHoursCard({ hours }: { hours: HourRow[] }) {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const updateStatus = () => {
      setIsOpen(isRestaurantOpen(hours));
    };

    updateStatus();
    const interval = window.setInterval(updateStatus, 60_000);

    return () => window.clearInterval(interval);
  }, [hours]);

  return (
    <div className="rounded-2xl bg-white p-8 shadow-lg shadow-poca-charcoal/5">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h3 className="font-serif text-2xl text-poca-charcoal">Opening Hours</h3>
        {isOpen !== null && (
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] ${
              isOpen
                ? "bg-poca-green/10 text-poca-green"
                : "bg-poca-charcoal/8 text-poca-charcoal/55"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isOpen ? "animate-pulse bg-poca-green" : "bg-poca-charcoal/35"
              }`}
            />
            {isOpen ? "Open Now" : "Closed"}
          </span>
        )}
      </div>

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
  );
}
