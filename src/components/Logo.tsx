import Link from "next/link";
import { SantaHat } from "./festive/SantaHat";

type Props = {
  className?: string;
  variant?: "mark" | "heart" | "full";
  label?: string;
  /** Puts the New Year hat on the heart. */
  hat?: boolean;
};

/** Brand logo rendered through a CSS mask so it inherits `currentColor`. */
export function Logo({
  className = "h-10 w-28",
  variant = "mark",
  label = "Bambaşka Waffle",
  hat = false,
}: Props) {
  const file =
    variant === "heart"
      ? "/images/brand/logo-heart.svg"
      : variant === "full"
        ? "/images/brand/logo-full.svg"
        : "/images/brand/logo-mark.svg";
  const style = { ["--logo" as string]: `url(${file})` };
  if (!hat) {
    return (
      <span
        role="img"
        aria-label={label}
        className={`logo-mask ${className}`}
        style={style}
      />
    );
  }
  // The hat is placed in the logo's own units (cqh), so it follows any logo size.
  return (
    <span
      role="img"
      aria-label={label}
      className={`relative inline-block [container-type:size] ${className}`}
    >
      <span className="logo-mask block h-full w-full" style={style} />
      <SantaHat className={HAT[variant]} />
    </span>
  );
}

/** Size and place of the hat on the heart's left lobe in each drawing, in shares of the logo box height. */
const HAT = {
  mark: "left-[calc(50%-101cqh)] top-[-3cqh] w-[42cqh] -rotate-[12deg] drop-shadow-[0_1.5px_1.5px_rgb(0_0_0/0.5)]",
  heart:
    "left-[calc(50%-101cqh)] top-[-3cqh] w-[42cqh] -rotate-[12deg] drop-shadow-[0_1.5px_1.5px_rgb(0_0_0/0.5)]",
  full: "left-[calc(50%-75.5cqh)] top-[4.5cqh] w-[28cqh] -rotate-[12deg] drop-shadow-[0_2px_2px_rgb(0_0_0/0.5)]",
} as const;

export function LogoLink({
  className,
  hat = false,
}: {
  className?: string;
  hat?: boolean;
}) {
  return (
    <Link
      href="/"
      className="inline-flex items-center"
      aria-label="Bambaşka Waffle anasayfa"
    >
      <Logo className={className} hat={hat} />
    </Link>
  );
}
