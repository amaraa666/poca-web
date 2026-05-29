import Image from "next/image";

type LogoProps = {
  className?: string;
  variant?: "default" | "bold";
};

export function Logo({ className = "", variant = "default" }: LogoProps) {
  const sizeClass =
    variant === "bold"
      ? "h-28 w-28 md:h-36 md:w-36"
      : "h-10 w-10 sm:h-12 sm:w-12";

  return (
    <Image
      src="/images/logo.png"
      alt="Poca Pizzeria"
      width={200}
      height={200}
      className={`object-contain ${sizeClass} ${className}`}
      priority={variant === "default"}
    />
  );
}
