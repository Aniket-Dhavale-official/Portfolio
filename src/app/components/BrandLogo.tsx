import { useId } from "react";

interface BrandLogoProps {
  variant?: "current" | "gold";
  className?: string;
}

export function BrandLogo({ variant = "current", className = "h-8 w-auto" }: BrandLogoProps) {
  const gradientId = useId();
  const stroke = variant === "gold" ? `url(#${gradientId})` : "currentColor";

  return (
    <svg
      aria-hidden="true"
      viewBox="4 4 192 92"
      fill="none"
      className={className}
    >
      {variant === "gold" && (
        <defs>
          <linearGradient id={gradientId} x1="10" y1="10" x2="190" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f0d78c" />
            <stop offset="50%" stopColor="#d5af54" />
            <stop offset="100%" stopColor="#b88e33" />
          </linearGradient>
        </defs>
      )}
      <g stroke={stroke} strokeWidth="3.2" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M46 10L10 90H22.5L33.12 66.4H58.88L69.5 90H82Z" />
        <path d="M46 37.78L38.25 55H53.75Z" />
        <path d="M55.5 10H68L91.5 62.22L109.87 21.4H150A28.6 28.6 0 0 1 150 78.6H118.63L140.77 29.4H128.27L101 90H150A40 40 0 0 0 150 10H127.5L91.5 90Z" />
      </g>
    </svg>
  );
}
