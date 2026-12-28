import React from "react";

interface MarkProps {
  className?: string;
}

export function MonogramMark({ className = "h-10 w-10" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="24"
        r="21.5"
        stroke="#C9A45C"
        strokeWidth="1.25"
      />
      <circle
        cx="24"
        cy="24"
        r="17.5"
        stroke="#C9A45C"
        strokeOpacity="0.32"
        strokeWidth="0.75"
      />
      <path
        d="M24 12V34"
        stroke="#DFC180"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M13 18H35"
        stroke="#DFC180"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M16 34H32"
        stroke="#DFC180"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M13 18L9.5 26H16.5L13 18Z"
        stroke="#C9A45C"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M35 18L31.5 26H38.5L35 18Z"
        stroke="#C9A45C"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="11.5" r="1.75" fill="#DFC180" />
    </svg>
  );
}

export function JusticeSealSvg({ className = "h-44 w-44" }: MarkProps) {
  const ticks = Array.from({ length: 24 }, (_, idx) => {
    const angle = (idx * 15 * Math.PI) / 180;
    const isMajor = idx % 6 === 0;
    const inner = isMajor ? 82 : 85;
    const outer = 90;
    const x1 = 100 + Math.cos(angle) * inner;
    const y1 = 100 + Math.sin(angle) * inner;
    const x2 = 100 + Math.cos(angle) * outer;
    const y2 = 100 + Math.sin(angle) * outer;
    return { x1, y1, x2, y2, isMajor, idx };
  });

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Emblema da Balança da Justiça de Adilson Lopes Advocacia Previdenciária"
      role="img"
    >
      {/* Anéis arquitetônicos concêntricos */}
      <circle
        cx="100"
        cy="100"
        r="94"
        stroke="#C9A45C"
        strokeOpacity="0.45"
        strokeWidth="1"
        data-draw="circle"
      />
      <circle
        cx="100"
        cy="100"
        r="78"
        stroke="#C9A45C"
        strokeWidth="1.25"
        data-draw="circle"
      />
      <circle
        cx="100"
        cy="100"
        r="71"
        stroke="#DFC180"
        strokeOpacity="0.28"
        strokeWidth="0.75"
        strokeDasharray="2 4"
      />

      {/* Marcações geométricas */}
      {ticks.map((tick) => (
        <line
          key={tick.idx}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke="#C9A45C"
          strokeOpacity={tick.isMajor ? "0.9" : "0.35"}
          strokeWidth={tick.isMajor ? "1.4" : "0.8"}
        />
      ))}

      {/* Balança da Justiça vetorial autoral (centralizada com respiro acima do texto) */}
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Coluna central e base */}
        <path
          d="M100 42V122"
          stroke="#DFC180"
          strokeWidth="2"
          data-draw="stroke"
        />
        <path
          d="M80 122H120"
          stroke="#DFC180"
          strokeWidth="2"
          data-draw="stroke"
        />
        <path
          d="M72 128H128"
          stroke="#C9A45C"
          strokeOpacity="0.8"
          strokeWidth="1.4"
          data-draw="stroke"
        />

        {/* Coroamento */}
        <circle cx="100" cy="40" r="4.2" stroke="#DFC180" strokeWidth="1.6" />
        <circle cx="100" cy="40" r="1.4" fill="#DFC180" />

        {/* Travessão */}
        <path
          d="M54 62H146"
          stroke="#DFC180"
          strokeWidth="1.9"
          data-draw="stroke"
        />
        <path
          d="M85 62C91 56 109 56 115 62"
          stroke="#C9A45C"
          strokeWidth="1.2"
          data-draw="stroke"
        />

        {/* Prato esquerdo */}
        <path
          d="M56 62L42 94"
          stroke="#C9A45C"
          strokeWidth="1.3"
          data-draw="stroke"
        />
        <path
          d="M56 62L70 94"
          stroke="#C9A45C"
          strokeWidth="1.3"
          data-draw="stroke"
        />
        <path
          d="M39 94C43 105 69 105 73 94H39Z"
          stroke="#DFC180"
          strokeWidth="1.5"
          fill="#C9A45C"
          fillOpacity="0.14"
          data-draw="stroke"
        />

        {/* Prato direito */}
        <path
          d="M144 62L130 94"
          stroke="#C9A45C"
          strokeWidth="1.3"
          data-draw="stroke"
        />
        <path
          d="M144 62L158 94"
          stroke="#C9A45C"
          strokeWidth="1.3"
          data-draw="stroke"
        />
        <path
          d="M127 94C131 105 157 105 161 94H127Z"
          stroke="#DFC180"
          strokeWidth="1.5"
          fill="#C9A45C"
          fillOpacity="0.14"
          data-draw="stroke"
        />
      </g>

      {/* Registro profissional com respiro claro abaixo do pedestal e dentro do anel */}
      <text
        x="100"
        y="151"
        textAnchor="middle"
        fill="#DFC180"
        fontSize="8.2"
        letterSpacing="2.1"
        fontFamily="var(--font-ibm-mono), monospace"
      >
        OAB/RJ 205.789
      </text>
    </svg>
  );
}
