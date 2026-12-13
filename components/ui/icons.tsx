type P = { className?: string };
const base = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function ArrowIcon({ className = "size-4" }: P) {
  return (
    <svg {...base} className={`${className} transition-transform duration-300 group-hover/cta:translate-x-1`}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function MenuIcon({ open, className = "size-6" }: P & { open: boolean }) {
  return (
    <svg {...base} className={className}>
      {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

const concernPaths = {
  wave: "M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7ZM8.7 11 7 9.3a1.4 1.4 0 0 0-2 2L7.6 14M15.3 11 17 9.3a1.4 1.4 0 0 1 2 2L16.4 14M5.2 10.8c-2 .7-3 2-2.6 3.6.3 1.2 1.3 2 2.5 2.8l2.4 1.5M18.8 10.8c2 .7 3 2 2.6 3.6-.3 1.2-1.3 2-2.5 2.8l-2.4 1.5M8 19.5c2.5 1 5.5 1 8 0M12 2.5v3M7 4l1.2 1.7M17 4l-1.2 1.7",
  people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3.3 3.1-5 7-5s7 1.7 7 5M17 11a2.5 2.5 0 1 0 0-5M18 15c2.4.4 4 1.7 4 4",
  spark: "M10.5 18.5c0-2.6-1.4-4.2-3.6-4.2-1 0-2 .4-2.7 1.1l-.8-3.6.4-1.9 1.5.1c.7 0 1.2-.5 1.2-1.1V7.2C6.5 6.5 6 6 5.3 6H3.8c-.7 0-1.3.5-1.5 1.2l-1 5.8c-.4 2-.3 4 .5 5.3.7 1 1.9 1.6 3.6 1.6h3.4c1 0 1.7-.6 1.7-1.4ZM13.5 18.5c0-2.6 1.4-4.2 3.6-4.2 1 0 2 .4 2.7 1.1l.8-3.6-.4-1.9-1.5.1c-.7 0-1.2-.5-1.2-1.1V7.2c0-.7.5-1.2 1.2-1.2h1.5c.7 0 1.3.5 1.5 1.2l1 5.8c.4 2 .3 4-.5 5.3-.7 1-1.9 1.6-3.6 1.6h-3.4c-1 0-1.7-.6-1.7-1.4ZM6 17c1 .6 2 .8 3 .6M18 17c-1 .6-2 .8-3 .6",
  heart: "M9 20s-6.5-4-6.5-8.5a3.6 3.6 0 0 1 6.5-2 3.6 3.6 0 0 1 6.5 2C15.5 16 9 20 9 20ZM9.8 10.2 7.5 13h2l-1 2.8 2.5-3.2H9ZM17 4.7a2 2 0 1 1 3.4 1.4c-.7.6-1.4.9-1.4 1.9M19 10h.01M17.2 16.7a2.1 2.1 0 1 1 3.6 1.5c-.5.4-.7.9-.7 1.5h-2c0-.6-.2-1.1-.7-1.5M18.1 21.3h2",
  globe: "M12 8a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM7.5 12.5h9M12 8c-1 1.2-1.5 2.7-1.5 4.5S11 15.8 12 17c1-1.2 1.5-2.7 1.5-4.5S13 9.2 12 8ZM4 6a1.7 1.7 0 1 0 0-3.4A1.7 1.7 0 0 0 4 6ZM1.5 10c0-1.5 1-2.5 2.5-2.5S6.5 8.5 6.5 10M20 6a1.7 1.7 0 1 0 0-3.4A1.7 1.7 0 0 0 20 6ZM17.5 10c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5M12 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM9.3 23c.2-1.3 1.2-2 2.7-2s2.5.7 2.7 2",
} as const;

export function ConcernIcon({ name, className = "size-6" }: P & { name: keyof typeof concernPaths }) {
  return (
    <svg {...base} strokeWidth={1.4} className={className}>
      <path d={concernPaths[name]} />
    </svg>
  );
}

const factPaths = {
  clock: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  camera: "M3 8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8ZM15 10l6-3v10l-6-3",
  lock: "M6 11V8a6 6 0 1 1 12 0v3M5 11h14v9H5v-9Z",
} as const;

export function FactIcon({ name, className = "size-5" }: P & { name: keyof typeof factPaths }) {
  return (
    <svg {...base} className={className}>
      <path d={factPaths[name]} />
    </svg>
  );
}
