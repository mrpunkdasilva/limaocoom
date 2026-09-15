import { Skeleton, SkeletonLine } from "@/shared/components/ui/skeleton";

export default function AdminProductsLoading() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <SkeletonLine className="w-36 h-8" />
          <SkeletonLine className="w-28" />
        </div>
        <Skeleton className="h-10 w-32 rounded-lg" />
      </div>

      {/* Search Input */}
      <Skeleton className="h-10 w-full rounded-lg" />

      {/* Product List */}
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="border shadow-xs rounded-xl bg-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Skeleton className="h-10 w-10 rounded-lg flex-shrink-0" />
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <SkeletonLine className="w-40 h-4" />
                    <Skeleton className="h-4 w-4 rounded-sm" />
                  </div>
                  <div className="flex items-center gap-3">
                    <SkeletonLine className="w-20" />
                    <SkeletonLine className="w-24" />
                    <Skeleton className="h-5 w-16 rounded-md" />
                  </div>
                </div>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <Skeleton className="h-8 w-8 rounded-lg" />
                <Skeleton className="h-8 w-8 rounded-lg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
