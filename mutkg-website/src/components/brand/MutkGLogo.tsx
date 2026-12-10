import React from "react";

interface MutkGLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function MutkGLogo({
  variant = "light",
  showTagline = false,
  className = "",
}: MutkGLogoProps) {
  const primaryText = variant === "light" ? "#FFFFFF" : "#101D38";
  const mFill = variant === "light" ? "#FFFFFF" : "#101D38";
  const circuitStroke = variant === "light" ? "#101D38" : "#FFFFFF";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Custom SVG Monogram: Connected M-G with Circuit Traces & Gold Orbit */}
      <svg
        width="46"
        height="42"
        viewBox="0 0 120 105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Left & Center Geometric 'M' */}
        <path
          d="M18 82V18L52 44L84 18V40L68 40V36L52 49L34 35V82H18Z"
          fill={mFill}
        />
        {/* Internal Circuit Traces inside left leg of M */}
        <path
          d="M23 82V52M27 82V46M31 82V56"
          stroke={circuitStroke}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="23" cy="50" r="2.2" fill={circuitStroke} />
        <circle cx="27" cy="44" r="2.2" fill={circuitStroke} />
        <circle cx="31" cy="54" r="2.2" fill={circuitStroke} />

        {/* Interlocking Electric Blue 'G' */}
        <path
          d="M98 34H62L50 46V74L64 88H98L110 76V56H78V68H94V74L88 78H68L62 72V48L68 42H98V34Z"
          fill="#1677FF"
        />

        {/* Dynamic Gold Orbital Arc */}
        <path
          d="M10 74C4 58 28 32 66 19C94 9 112 12 115 22C117 29 102 44 74 56C40 71 15 84 10 74Z"
          stroke="#D6A84F"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle
          cx="113"
          cy="18"
          r="4"
          fill="#101D38"
          stroke="#D6A84F"
          strokeWidth="2.5"
        />
      </svg>

      {/* Wordmark & Descriptor */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center text-xl sm:text-2xl font-extrabold tracking-tight font-heading">
          <span style={{ color: primaryText }}>Mutk</span>
          <span className="mx-0.5 inline-block h-1.5 w-3 rounded-xs bg-gold-500" />
          <span style={{ color: primaryText }}>G</span>
        </div>
        <span className="mt-1 text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-electric-500 uppercase">
          Software Solutions
        </span>
        {showTagline && (
          <span
            className="mt-1 text-[11px] italic opacity-85"
            style={{ color: primaryText }}
          >
            Building Software. Sustaining Growth.
          </span>
        )}
      </div>
    </div>
  );
}
