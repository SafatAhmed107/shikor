/** Shikor mark: a plot outline with a root growing down and branching like a family tree. */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden>
      <rect x="4.5" y="3.5" width="23" height="12" rx="1" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M16 15.5V22M16 19.5L11 24.5M16 19.5L21 24.5M16 22V28.5M11 24.5L8.5 28.5M21 24.5L23.5 28.5"
        stroke="#B5452F"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
