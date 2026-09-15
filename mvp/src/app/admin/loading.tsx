import { Skeleton, SkeletonLine } from "@/shared/components/ui/skeleton";

export default function AdminLoading() {
  return (
    <div className="space-y-6">
      <SkeletonLine className="w-48 h-8" />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="border shadow-xs rounded-xl bg-card p-4">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-lg flex-shrink-0" />
              <div className="space-y-1">
                <Skeleton className="h-7 w-12 rounded-md" />
                <SkeletonLine className="w-24" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="border shadow-xs rounded-xl bg-card p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Skeleton className="h-6 w-6 rounded-md flex-shrink-0" />
              <div className="space-y-1">
                <SkeletonLine className="w-36 h-5" />
                <SkeletonLine className="w-48" />
              </div>
            </div>
            <Skeleton className="h-5 w-5 rounded-md flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
