import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ClipboardCheck,
  Gauge,
  Network,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { HeroPanel } from "@/components/hero-panel";
import { LogoStrip } from "@/components/logo-strip";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kiln — Release risk scoring for teams that ship daily" },
      {
        name: "description",
        content:
          "Kiln scores every release from 40+ signals, gates the risky ones, and tells your team exactly what to fix before production finds out.",
      },
      { property: "og:title", content: "Kiln — Release risk scoring for teams that ship daily" },
      {
        property: "og:description",
        content:
          "Release intelligence for teams that ship every day. Risk scoring, deploy gates and rollback signals in one place.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Kiln — Know before you ship" },
      {
        name: "twitter:description",
        content: "Risk scoring, deploy gates and rollback signals for everyday shipping.",
      },
    ],
  }),
  component: HomePage,
});

const STATS = [
  { value: "2.4M", label: "deploys scored" },
  { value: "38%", label: "fewer rollbacks" },
  { value: "11 min", label: "median time-to-signal" },
  { value: "99.99%", label: "ingest uptime" },
];

const FEATURES = [
  {
    icon: Gauge,
    title: "One risk score, no arguments",
    body: "Forty-plus signals — test deltas, coverage drift, incident history, on-call load, time of day — collapse into a single number the whole team reads the same way.",
    span: "lg:col-span-2",
    visual: "gauge" as const,
  },
  {
    icon: ShieldCheck,
    title: "Gates that hold",
    body: "Set a threshold once. Kiln blocks the release in CI and posts the reason where the team already is.",
    span: "lg:col-span-1",
  },
  {
    icon: Activity,
    title: "Canary signals",
    body: "The first 10% of traffic is watched for error rate, latency and saturation before the rest rolls out.",
    span: "lg:col-span-1",
  },
  {
    icon: Network,
    title: "Blast radius mapping",
    body: "Kiln traces the dependency graph so you know which services, queues and dashboards a change can touch — before the change lands.",
    span: "lg:col-span-2",
    visual: "graph" as const,
  },
  {
    icon: RotateCcw,
    title: "Rollback radar",
    body: "One click back to the last known-good build, with the diff and approvals attached.",
    span: "lg:col-span-1",
  },
  {
    icon: ClipboardCheck,
    title: "Audit trail by default",
    body: "Every score, override and approval is timestamped and exportable — the evidence your SOC 2 auditor asks for.",
    span: "lg:col-span-2",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Connect",
    body: "Point Kiln at GitHub, GitLab or your CI provider. Two minutes, no agents, no YAML to babysit.",
  },
  {
    n: "02",
    title: "Score",
    body: "Every pull request and release gets a risk score with the three signals that moved it most.",
  },
  {
    n: "03",
    title: "Ship",
    body: "Gates block the risky ones. Everything else goes out with a one-line summary in Slack.",
  },
];

const QUOTES = [
  {
    quote:
      "We went from arguing about whether a deploy was safe to reading one number. Friday releases stopped being a personality test.",
    name: "Amara Reyes",
    role: "VP Engineering, Northwind",
    initials: "AR",
  },
  {
    quote:
      "Kiln caught a migration that would have locked our billing table for nine minutes. It paid for the year in one afternoon.",
    name: "Jonas Meyer",
    role: "Staff Platform Engineer, Basalt",
    initials: "JM",
  },
  {
    quote:
      "The audit trail alone replaced a spreadsheet three people maintained. Our SOC 2 evidence took an hour instead of a week.",
    name: "Keiko Tanaka",
    role: "Head of Security, Meridian",
    initials: "KT",
  },
];

function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-60 [mask-image:radial-gradient(70%_55%_at_50%_0%,black,transparent)]" />
        <div className="pointer-events-none absolute inset-x-0 -top-40 h-[32rem] ember-glow" />

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-8 pt-16 text-center sm:px-8 sm:pt-24">
          <div className="animate-rise inline-flex items-center gap-2 rounded-full border border-hairline bg-card/70 px-3 py-1.5 backdrop-blur">
            <Sparkles className="size-3.5 text-primary" />
            <span className="text-xs text-muted-foreground">
              Public beta · now scoring 40+ signals
            </span>
          </div>

          <h1
            className="animate-rise mx-auto mt-6 max-w-3xl font-display text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[4.25rem]"
            style={{ animationDelay: "80ms" }}
          >
            Know <span className="text-ember">before</span> you ship.
          </h1>

          <p
            className="animate-rise mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Kiln watches every pull request, deploy and canary, scores release risk in real time, and
            tells your team exactly what to fix before production finds out for you.
          </p>

          <div
            className="animate-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "240ms" }}
          >
            <Button asChild size="lg" className="w-full rounded-full px-6 sm:w-auto">
              <Link to="/pricing">
                Start free
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full rounded-full border-hairline bg-transparent px-6 sm:w-auto"
            >
              <Link to="/features">See how scoring works</Link>
            </Button>
          </div>

          <p
            className="animate-rise mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
            style={{ animationDelay: "300ms" }}
          >
            Free for 5 engineers · no credit card
          </p>
        </div>

        <div className="relative mx-auto mt-6 w-full max-w-5xl px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="animate-rise" style={{ animationDelay: "360ms" }}>
            <HeroPanel />
          </div>
        </div>
      </section>

      <LogoStrip />

      <section className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-y-8 rounded-2xl border border-hairline bg-card/50 px-6 py-8 sm:px-10 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pt-24 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
            The platform
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] text-foreground sm:text-4xl">
            Everything between the merge button and the pager.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Kiln sits on top of the tooling you already run. It doesn't replace your CI — it reads it,
            scores it, and decides what deserves a human decision.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-hairline bg-card/60 p-6 transition-colors hover:border-primary/25 hover:bg-card",
                feature.span,
              )}
            >
              <div className="pointer-events-none absolute inset-0 card-sheen opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative">
                <span className="grid size-9 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <feature.icon className="size-4" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>

                {feature.visual === "gauge" && (
                  <div className="mt-5 flex items-end gap-1.5">
                    {[24, 38, 30, 52, 44, 66, 58, 74, 68, 88, 82, 96].map((h, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-sm bg-primary/25 transition-colors group-hover:bg-primary/40"
                        style={{ height: `${h * 0.5}px` }}
                      />
                    ))}
                  </div>
                )}

                {feature.visual === "graph" && (
                  <div className="mt-5 flex items-center gap-2">
                    {["edge", "auth", "billing", "queue", "search"].map((node, i) => (
                      <span
                        key={node}
                        className={cn(
                          "rounded-full border px-2.5 py-1 font-mono text-[10px]",
                          i === 2
                            ? "border-primary/40 bg-primary/12 text-primary"
                            : "border-hairline text-muted-foreground",
                        )}
                      >
                        {node}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pt-24 sm:px-8">
        <div className="rounded-3xl border border-hairline bg-surface/50 px-6 py-12 sm:px-10">
          <div className="max-w-xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
              How it works
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] text-foreground">
              Three steps, one afternoon.
            </h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.n} className="relative border-t border-hairline pt-5">
                <span className="absolute -top-px left-0 h-px w-10 bg-primary" />
                <span className="font-mono text-xs text-primary">{step.n}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pt-24 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
            Field notes
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] text-foreground sm:text-4xl">
            Teams that stopped shipping blind.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {QUOTES.map((q) => (
            <figure
              key={q.name}
              className="flex flex-col justify-between rounded-2xl border border-hairline bg-card/60 p-6"
            >
              <blockquote className="text-sm leading-relaxed text-foreground/85">
                “{q.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-hairline pt-4">
                <span className="grid size-9 place-items-center rounded-full border border-hairline bg-surface-raised font-mono text-[11px] text-foreground/70">
                  {q.initials}
                </span>
                <div>
                  <p className="text-xs font-medium text-foreground">{q.name}</p>
                  <p className="text-[11px] text-muted-foreground">{q.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="pt-24">
        <CtaBand />
      </div>
    </>
  );
}
