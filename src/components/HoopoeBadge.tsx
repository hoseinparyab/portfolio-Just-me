/**
 * Small secondary team symbol (hoopoe) — used ONLY in the optional Team mention,
 * never as Hosein's personal logo or mascot.
 */
export function HoopoeBadge() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 17c2-5 6-8 10-8 2 0 4 1 4 3-2 1-3 3-4 5-3 1-7 1-10 0Z" />
      <path d="M12 9l-2-4M14 9l1-5M16 10l3-3" />
      <path d="M19 12l3-1" />
    </svg>
  );
}
