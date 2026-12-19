import { Logo } from "./Logo";

/**
 * Round brand badge: the heart-waffle mark inside a slowly turning ring of text.
 * Positioning (absolute, size) comes from `className`; the inner box is relative.
 */
export function Sticker({
  className = "",
  festiveYear,
}: {
  className?: string;
  /** Set while the New Year look is on: the badge turns red and greets the year. */
  festiveYear?: number;
}) {
  return (
    <div className={className} aria-hidden>
      <div className="relative h-full w-full">
        <svg
          viewBox="0 0 200 200"
          className="absolute inset-0 h-full w-full animate-sticker drop-shadow-[0_14px_22px_rgba(28,26,21,0.28)]"
        >
          <circle
            cx="100"
            cy="100"
            r="100"
            fill={festiveYear ? "#a3213a" : "#002c07"}
          />
          <circle
            cx="100"
            cy="100"
            r="92"
            fill="none"
            stroke="#f3cc6b"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <defs>
            <path
              id="sticker-ring"
              d="M100,100 m-71,0 a71,71 0 1,1 142,0 a71,71 0 1,1 -142,0"
            />
          </defs>
          <text
            fill="#f3cc6b"
            fontSize="16"
            fontWeight="800"
            textLength="438"
            lengthAdjust="spacing"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            <textPath href="#sticker-ring">
              {festiveYear
                ? `MUTLU YILLAR • HOŞ GELDİN ${festiveYear} •`
                : "SEN BAŞKASIN • BAMBAŞKA WAFFLE •"}
            </textPath>
          </text>
        </svg>
        <Logo
          variant="heart"
          className="absolute inset-0 m-auto h-[34%] w-[40%] text-honey-300"
        />
      </div>
    </div>
  );
}
