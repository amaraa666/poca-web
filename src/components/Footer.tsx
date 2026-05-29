import { Logo } from "./Logo";

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/pocapizzeria/" },
  { label: "Contact: 7777-1088", href: "#visit" },
];

export function Footer() {
  return (
    <footer className="bg-poca-charcoal px-6 py-16 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <Logo className="mb-4" />
            <p className="text-sm leading-relaxed text-white/60">
              Urban sourdough craft. Every pie hand-stretched, every fire
              tended with intention. /Uria/
            </p>
          </div>

          <div className="flex gap-16 sm:gap-24">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                Legal
              </p>
              <ul className="space-y-3">
                {legalLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                Social
              </p>
              <ul className="space-y-3">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-14 border-t border-white/10 pt-8 text-center text-xs text-white/40">
          © {new Date().getFullYear()} Poca Pizzeria. Urban Sourdough Craft.
        </p>
      </div>
    </footer>
  );
}
