import { Skeleton, SkeletonCard, SkeletonLine } from "@/shared/components/ui/skeleton";

export default function SearchLoading() {
  return (
    <div className="flex flex-col p-4 sm:p-6 pb-28 gap-8">
      {/* Search Input Bar */}
      <Skeleton className="h-11 w-full rounded-xl" />

      {/* Category Pills */}
      <div className="flex gap-2">
        <Skeleton className="h-7 w-16 rounded-lg" />
        <Skeleton className="h-7 w-20 rounded-lg" />
        <Skeleton className="h-7 w-14 rounded-lg" />
        <Skeleton className="h-7 w-18 rounded-lg" />
        <Skeleton className="h-7 w-16 rounded-lg" />
      </div>

      {/* Results Header */}
      <div className="flex justify-between items-center px-1">
        <SkeletonLine className="w-40" />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}
