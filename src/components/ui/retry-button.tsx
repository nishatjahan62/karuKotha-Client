"use client";

import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RetryButtonProps {
  readonly className?: string;
  readonly label?: string;
}

export function RetryButton({
  className,
  label = "Try again",
}: RetryButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      variant="outline"
      disabled={isPending}
      onClick={() => {
        startTransition(() => {
          router.refresh();
        });
      }}
      className={cn(
        "h-11 gap-2 rounded-full border-terracotta/30 bg-cream-light px-5 text-sm font-semibold text-terracotta shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/50 hover:bg-cream-dark/50 hover:text-terracotta-dark hover:shadow-raised active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <RefreshCw
        aria-hidden="true"
        className={cn("size-4", isPending && "animate-spin")}
        strokeWidth={1.75}
      />
      {isPending ? "Retrying..." : label}
    </Button>
  );
}
