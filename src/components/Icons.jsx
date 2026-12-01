const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const ArrowUpRight = () => (
  <svg {...base} strokeWidth="2.2"><path d="M7 17L17 7M8 7h9v9" /></svg>
);
export const ArrowLeft = () => (
  <svg {...base} strokeWidth="2.2"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const ArrowRight = () => (
  <svg {...base} strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Check = () => (
  <svg {...base} strokeWidth="2"><path d="M5 12l4 4 10-10" /></svg>
);
export const MenuIcon = () => (
  <svg {...base} strokeWidth="2.2"><path d="M4 8h16M4 16h11" /></svg>
);
export const CloseIcon = () => (
  <svg {...base} width="20" height="20" strokeWidth="2.2"><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const HouseIcon = () => (
  <svg {...base} strokeWidth="2"><path d="M3 20h18M5 20V9l7-5 7 5v11M10 20v-6h4v6" /></svg>
);
export const Plus = () => (
  <svg {...base} strokeWidth="2.2"><path d="M12 5v14M5 12h14" /></svg>
);
export const Star = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7L2 9.5l7.1-.6z" />
  </svg>
);

// Strata mark: three stacked layers in a rounded tile.
export const Logo = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" rx="12" fill="#161412" />
    <path d="M11 13h18M11 20h12M11 27h18" fill="none" stroke="#F7E2D0" strokeWidth="4.2" strokeLinecap="square" />
  </svg>
);
