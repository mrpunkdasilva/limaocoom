import { Skeleton, SkeletonLine } from "@/shared/components/ui/skeleton";

export default function KitsLoading() {
  return (
    <div className="flex flex-col p-4 sm:p-6 pb-28 gap-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Skeleton className="h-9 w-9 rounded-lg" />
        <div className="space-y-1">
          <SkeletonLine className="w-56 h-6" />
          <SkeletonLine className="w-72" />
        </div>
      </div>

      {/* Kits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-5 p-5 sm:p-6 rounded-2xl border bg-card">
            {/* Kit Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5 flex-1">
                <Skeleton className="h-5 w-20 rounded-md" />
                <SkeletonLine className="w-48 h-5" />
                <SkeletonLine className="w-36" />
              </div>
              <Skeleton className="h-11 w-11 rounded-xl" />
            </div>

            {/* Items list */}
            <div className="rounded-xl border bg-accent/40 p-4 sm:p-5 space-y-4">
              <SkeletonLine className="w-24" />
              {Array.from({ length: 3 }).map((_, j) => (
                <div key={j} className="flex items-start gap-3">
                  <Skeleton className="h-7 w-7 rounded-md flex-shrink-0" />
                  <div className="flex-1 space-y-1">
                    <SkeletonLine className="w-full" />
                    <SkeletonLine className="w-20" />
                  </div>
                </div>
              ))}
              <SkeletonLine className="w-40" />
            </div>

            {/* Total + CTA */}
            <div className="mt-auto space-y-4">
              <div className="flex items-center justify-between border-t pt-4">
                <SkeletonLine className="w-24" />
                <Skeleton className="h-6 w-28 rounded-md" />
              </div>
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
