// The Veenus mark: two red bands meeting in a "V", as on the letterhead,
// followed by the name.
export function VMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 284 231" className={className} aria-hidden="true">
      <polygon points="212,0 284,0 178,182 140,124" fill="#b11e26" />
      <polygon points="0,0 60,0 178,182 150,231" fill="#eb1d34" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <VMark className="h-[1.5em] w-auto" />
      <span className="font-bold uppercase tracking-[-0.02em] leading-none">
        Veenus
        <span className="font-medium"> Engineering</span>
      </span>
    </span>
  );
}
