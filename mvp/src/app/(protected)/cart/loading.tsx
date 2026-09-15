import { Skeleton, SkeletonCard, SkeletonLine } from "@/shared/components/ui/skeleton";

export default function CartLoading() {
  return (
    <div className="flex flex-col gap-8 p-4 sm:p-6 pb-28">
      {/* Header */}
      <div className="space-y-1">
        <SkeletonLine className="w-56 h-6" />
        <SkeletonLine className="w-48" />
      </div>

      {/* Items List */}
      <div className="space-y-4">
        <SkeletonLine className="w-40" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
        <div className="flex justify-center pt-2">
          <Skeleton className="h-9 w-36 rounded-lg" />
        </div>
      </div>

      {/* Summary Section */}
      <div className="space-y-4">
        <SkeletonLine className="w-40" />

        {/* Coupon */}
        <div className="p-4 sm:p-5 border-dashed bg-card space-y-3 rounded-2xl border">
          <div className="flex items-center justify-between">
            <SkeletonLine className="w-40" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-10 flex-1 rounded-xl" />
            <Skeleton className="h-10 w-20 rounded-xl" />
          </div>
        </div>

        {/* Totals Card */}
        <div className="border rounded-2xl shadow-xs bg-card divide-y divide-border/60">
          <div className="p-4 sm:p-5 space-y-1">
            <SkeletonLine className="w-36" />
            <Skeleton className="h-6 w-28 rounded-md" />
          </div>
          <div className="p-4 sm:p-5 space-y-1">
            <SkeletonLine className="w-44" />
            <Skeleton className="h-9 w-36 rounded-md" />
            <SkeletonLine className="w-56" />
          </div>
        </div>

        {/* WhatsApp Button */}
        <Skeleton className="h-14 w-full rounded-2xl" />
        <SkeletonLine className="w-64 mx-auto" />
      </div>
    </div>
  );
}
