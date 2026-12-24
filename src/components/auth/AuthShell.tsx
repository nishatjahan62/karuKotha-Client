import { Check, Sparkles } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

interface AuthShellProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly children: ReactNode;
}

const highlights = [
  {
    title: "Handmade with heart",
    description:
      "Discover crafts made by independent artisans across Bangladesh.",
  },
  {
    title: "One account, every order",
    description:
      "Keep your details, orders, and favourite pieces together in one place.",
  },
  {
    title: "Built for every role",
    description:
      "Customers, sellers, and admins each get the right access for their work.",
  },
] as const;

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
}: AuthShellProps) {
  return (
    <main className="bg-cream px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-raised lg:grid-cols-[0.92fr_1.08fr]">
        <aside className="relative hidden overflow-hidden bg-forest px-10 py-12 text-cream-light lg:flex lg:flex-col lg:justify-between">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full border border-sand/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-forest-light/50 blur-2xl"
          />

          <div className="relative">
            <Link
              href="/"
              className="inline-flex rounded-md font-display text-2xl font-semibold tracking-[-0.02em] text-cream-light transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sand"
            >
              Karu<span className="text-sand">Kotha</span>
            </Link>

            <p className="mt-10 max-w-xs font-display text-3xl leading-tight font-medium text-balance">
              Every handmade piece carries a story worth keeping.
            </p>

            <ul className="mt-9 space-y-5">
              {highlights.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-sand/20 text-sand">
                    <Check
                      aria-hidden="true"
                      className="size-3.5"
                      strokeWidth={2}
                    />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-cream-light">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-cream-light/70">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="relative mt-10 text-xs text-cream-light/55">
            Traditional craft. Modern stories.
          </p>
        </aside>

        <section className="px-5 py-8 sm:px-10 sm:py-12 lg:px-12">
          <Badge
            variant="outline"
            className="h-7 border-terracotta/25 bg-cream-light px-3.5 text-[0.6875rem] font-semibold tracking-[0.16em] text-terracotta uppercase shadow-soft"
          >
            <Sparkles aria-hidden="true" className="size-3" />
            {eyebrow}
          </Badge>

          <h1 className="mt-4 font-display text-3xl leading-tight font-medium tracking-[-0.02em] text-charcoal sm:text-[2.15rem]">
            {title}
          </h1>

          <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>

          <div className="mt-8">{children}</div>
        </section>
      </div>
    </main>
  );
}
