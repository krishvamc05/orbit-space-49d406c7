import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function KilnMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid size-8 place-items-center rounded-[10px] border border-primary/30 bg-primary/12",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="size-4.5" fill="none">
        <path
          d="M12 3.2c2.6 2.2 4.6 4.3 4.6 7.1a4.6 4.6 0 1 1-9.2 0c0-1.5.6-2.7 1.6-3.9.3 1.2 1 2 2 2.4-.4-2 .3-3.9 1-5.6Z"
          fill="url(#kiln-flame)"
        />
        <path
          d="M12 21.2c-3.6 0-6.4-2.4-6.4-5.6 0-1.2.4-2.3 1.1-3.3.2 1.6 1 2.7 2.2 3.3"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          className="text-primary/45"
        />
        <defs>
          <linearGradient id="kiln-flame" x1="12" y1="3" x2="12" y2="15" gradientUnits="userSpaceOnUse">
            <stop stopColor="oklch(0.88 0.13 80)" />
            <stop offset="1" stopColor="oklch(0.66 0.19 38)" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <KilnMark />
      <span className="font-display text-[1.05rem] font-semibold tracking-tight text-foreground">
        kiln
      </span>
    </span>
  );
}

export function FooterWordmark() {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="Kiln home">
      <Wordmark />
    </Link>
  );
}
