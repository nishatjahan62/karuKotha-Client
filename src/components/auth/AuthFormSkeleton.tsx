export function AuthFormSkeleton() {
  return (
    <div role="status" aria-live="polite" className="space-y-5">
      <span className="sr-only">Loading form</span>
      <div className="space-y-2">
        <div className="h-4 w-16 rounded-full bg-cream-dark" />
        <div className="h-12 w-full animate-pulse rounded-xl bg-cream-dark" />
      </div>
      <div className="space-y-2">
        <div className="h-4 w-20 rounded-full bg-cream-dark" />
        <div className="h-12 w-full animate-pulse rounded-xl bg-cream-dark" />
      </div>
      <div className="h-12 w-full animate-pulse rounded-xl bg-cream-dark" />
      <div className="h-px w-full bg-border" />
      <div className="h-12 w-full animate-pulse rounded-xl bg-cream-dark" />
    </div>
  );
}
