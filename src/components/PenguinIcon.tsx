/** Penguin-face icon for the Seasonal Items category (white face, dark eyes, orange beak). */
export function PenguinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        fill="#FFFFFF"
        d="M10 26c0-9 4-15 11-15 6 0 9 4 11 9 2-5 5-9 11-9 7 0 11 6 11 15 0 14-10 24-22 24S10 40 10 26Z"
      />
      <circle cx="21" cy="30" r="3.2" fill="#3B2A22" />
      <circle cx="43" cy="30" r="3.2" fill="#3B2A22" />
      <path fill="#E8913A" d="M27 35h10c0 3-2.4 5-5 5s-5-2-5-5Z" />
    </svg>
  );
}
