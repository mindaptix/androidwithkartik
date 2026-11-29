import type { ReactNode } from "react";

function Svg({
  children,
  className = "h-3.5 w-3.5",
  viewBox = "0 0 24 24",
}: {
  children: ReactNode;
  className?: string;
  viewBox?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function AndroidIcon() {
  return (
    <Svg>
      <path
        d="M7 10.5c0-2.2 1.8-4 4-4h2c2.2 0 4 1.8 4 4V17c0 1.1-.9 2-2 2H9c-1.1 0-2-.9-2-2v-6.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9 6 7.5 3.8M15 6l1.5-2.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 12h0M14 12h0"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function CodeIcon() {
  return (
    <Svg>
      <path
        d="M9 9 6 12l3 3M15 9l3 3-3 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function TerminalIcon() {
  return (
    <Svg>
      <path
        d="M4 6h16v12H4V6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M7 10l2 2-2 2M11 14h3.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function RocketIcon() {
  return (
    <Svg>
      <path
        d="M12 3c3.5 1 6 4.5 6 8.5 0 4-2.5 7.5-6 8.5-3.5-1-6-4.5-6-8.5C6 7.5 8.5 4 12 3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 8v6M9.5 11h5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function BoltIcon() {
  return (
    <Svg>
      <path
        d="M13 2 6 13h6l-1 9 7-11h-6l1-9Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function KotlinIcon() {
  return (
    <span className="text-[10px] font-black leading-none">K</span>
  );
}

