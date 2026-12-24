import { Truck } from "lucide-react";
import type { DeliveryInformation } from "@/types/catalog";

interface DeliveryDetailsProps {
  readonly delivery: DeliveryInformation;
}

export function DeliveryDetails({ delivery }: DeliveryDetailsProps) {
  const rows = [
    { label: "Inside Dhaka", value: delivery.insideDhaka },
    { label: "Outside Dhaka", value: delivery.outsideDhaka },
    { label: "Dispatch", value: delivery.dispatch },
    { label: "Returns", value: delivery.returns },
  ];

  return (
    <section
      aria-labelledby="delivery-heading"
      className="rounded-2xl border border-border/80 bg-cream-light/60 p-5 sm:p-6"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest"
        >
          <Truck className="size-4" strokeWidth={1.75} />
        </span>
        <h2
          id="delivery-heading"
          className="font-display text-lg font-semibold text-charcoal"
        >
          Delivery &amp; Returns
        </h2>
      </div>

      <dl className="mt-4 grid gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-[0.6875rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              {row.label}
            </dt>
            <dd className="mt-1 leading-6 text-charcoal/85">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
