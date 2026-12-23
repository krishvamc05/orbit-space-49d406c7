import { Check, CircleAlert, GitBranch, ShieldCheck, Timer, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

const CHECKS = [
  { label: "Migration dry-run · 14 statements", state: "pass" as const },
  { label: "Contract tests · 312 specs", state: "pass" as const },
  { label: "Canary error budget · 0.4%", state: "pass" as const },
  { label: "P95 latency regression · +38ms", state: "warn" as const },
  { label: "Feature flag `checkout_v3` unset", state: "fail" as const },
];

const STATE_STYLES = {
  pass: { icon: Check, ring: "border-success/30 bg-success/12 text-success" },
  warn: { icon: TriangleAlert, ring: "border-warning/30 bg-warning/12 text-warning" },
  fail: { icon: CircleAlert, ring: "border-destructive/35 bg-destructive/12 text-destructive" },
};

function RiskRing({ score }: { score: number }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);

  return (
    <div className="relative grid size-28 shrink-0 place-items-center">
      <svg viewBox="0 0 100 100" className="size-28 -rotate-90">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="7"
          stroke="var(--color-hairline)"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          stroke="var(--color-primary)"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="font-display text-3xl font-semibold leading-none text-foreground">
          {score}
        </span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          risk
        </span>
      </div>
    </div>
  );
}

export function HeroPanel() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-x-10 -top-16 bottom-0 ember-glow blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-hairline bg-card/85 shadow-[0_40px_120px_-40px_oklch(0_0_0/0.9)] backdrop-blur">
        {/* window chrome */}
        <div className="flex items-center gap-3 border-b border-hairline bg-surface/70 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-muted-foreground/30" />
            <span className="size-2.5 rounded-full bg-muted-foreground/30" />
            <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <GitBranch className="size-3" />
            <span>kiln / releases / api-gateway</span>
          </div>
          <span className="ml-auto rounded-full border border-hairline px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            prod
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Release 4.18.0 · 26 checks
              </p>
              <h2 className="mt-1.5 font-display text-lg font-semibold text-foreground">
                Ready to ship
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-success/25 bg-success/10 px-2.5 py-1">
              <span className="size-1.5 rounded-full bg-success animate-ember-pulse" />
              <span className="text-[11px] font-medium text-success">Low risk</span>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-5 rounded-xl border border-hairline bg-surface/60 p-4">
            <RiskRing score={82} />
            <div className="grid flex-1 gap-2.5">
              {[
                { icon: ShieldCheck, label: "Checks passed", value: "24 / 26" },
                { icon: Timer, label: "P95 latency", value: "−38 ms" },
                { icon: GitBranch, label: "Blast radius", value: "3 services" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-xs text-muted-foreground">
                    <row.icon className="size-3.5 text-primary/80" />
                    {row.label}
                  </span>
                  <span className="font-mono text-xs font-medium text-foreground">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <ul className="mt-4 space-y-1.5">
            {CHECKS.map((check) => {
              const style = STATE_STYLES[check.state];
              return (
                <li
                  key={check.label}
                  className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-accent/40"
                >
                  <span
                    className={cn(
                      "grid size-5 shrink-0 place-items-center rounded-full border",
                      style.ring,
                    )}
                  >
                    <style.icon className="size-3" />
                  </span>
                  <span className="truncate font-mono text-[11px] text-foreground/80">
                    {check.label}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-hairline pt-4">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["AR", "JM", "KT"].map((initials) => (
                  <span
                    key={initials}
                    className="grid size-6 place-items-center rounded-full border border-card bg-surface-raised font-mono text-[9px] font-medium text-foreground/70"
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <span className="text-[11px] text-muted-foreground">3 approvals</span>
            </div>
            <span className="rounded-md bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground">
              Ship release
            </span>
          </div>
        </div>
      </div>

      {/* floating signal card */}
      <div className="absolute -bottom-8 -left-4 hidden w-56 rounded-xl border border-hairline bg-popover/95 p-3 shadow-[0_24px_60px_-24px_oklch(0_0_0/0.9)] backdrop-blur sm:block">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Canary · 10%
          </span>
          <span className="size-1.5 rounded-full bg-success animate-ember-pulse" />
        </div>
        <div className="mt-2.5 flex items-end gap-1">
          {[38, 52, 44, 61, 55, 70, 64, 78, 72, 84, 80, 92].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm bg-primary/35"
              style={{ height: `${h * 0.34}px` }}
            />
          ))}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          <span className="font-medium text-foreground">0 errors</span> in 6h of traffic
        </p>
      </div>
    </div>
  );
}
