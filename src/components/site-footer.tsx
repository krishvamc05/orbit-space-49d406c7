import { Link } from "@tanstack/react-router";

import { Wordmark } from "@/components/logo";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", to: "/features" },
      { label: "Pricing", to: "/pricing" },
      { label: "Integrations", to: "/features" },
      { label: "Changelog", to: "/features" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/contact" },
      { label: "Careers", to: "/contact" },
      { label: "Contact", to: "/contact" },
      { label: "Press kit", to: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", to: "/features" },
      { label: "API reference", to: "/features" },
      { label: "Status", to: "/features" },
      { label: "Security", to: "/features" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="hairline-top mt-24 bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Release intelligence for teams that ship every day. Kiln scores risk before
              production does.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-hairline bg-card/60 px-3 py-1.5">
              <span className="size-1.5 rounded-full bg-success animate-ember-pulse" />
              <span className="text-xs text-muted-foreground">All systems operational</span>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-foreground/75 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kiln Systems, Inc. All rights reserved.</p>
          <div className="flex gap-5">
            <span className="transition-colors hover:text-foreground">Privacy</span>
            <span className="transition-colors hover:text-foreground">Terms</span>
            <span className="transition-colors hover:text-foreground">DPA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
