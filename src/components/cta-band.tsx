import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CtaBand({
  eyebrow = "Ready when you are",
  title = "Stop guessing. Start scoring.",
  body = "Connect a repo, ship your next release with a risk score attached. Free for the first five engineers, forever.",
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card px-6 py-14 text-center sm:px-14">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
        <div className="pointer-events-none absolute inset-x-0 -top-32 h-64 ember-glow" />
        <div className="relative">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">{eyebrow}</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold leading-[1.1] text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {body}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
              <Link to="/contact">Talk to engineering</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
