const COMPANIES = [
  "Northwind",
  "Halcyon",
  "Basalt",
  "Meridian",
  "Cobalt",
  "Foundry",
  "Lumen",
  "Sable",
];

export function LogoStrip() {
  return (
    <section aria-label="Customers" className="relative overflow-hidden py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-center font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
          Scoring releases for teams at
        </p>
      </div>
      <div className="relative mt-7">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee items-center gap-14 px-6">
          {[...COMPANIES, ...COMPANIES].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="font-display text-lg font-medium tracking-tight text-foreground/35 transition-colors hover:text-foreground/70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
