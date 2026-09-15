import { Skeleton, SkeletonLine } from "@/shared/components/ui/skeleton";

export default function ProductDetailLoading() {
  return (
    <div className="flex flex-col gap-8 p-4 sm:p-6 pb-32">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <Skeleton className="h-10 w-10 rounded-lg" />
        <Skeleton className="h-6 w-24 rounded-md" />
      </div>

      {/* Product Image */}
      <Skeleton className="w-full h-52 rounded-2xl" />

      {/* Title & SKU */}
      <div className="space-y-1">
        <SkeletonLine className="w-20" />
        <SkeletonLine className="w-3/4 h-6" />
      </div>

      {/* Price section */}
      <div className="bg-card p-5 rounded-xl border space-y-2">
        <SkeletonLine className="w-32" />
        <div className="flex items-baseline gap-2">
          <Skeleton className="h-8 w-32 rounded-md" />
          <Skeleton className="h-5 w-20 rounded-md" />
        </div>
        <SkeletonLine className="w-48" />
      </div>

      {/* Description */}
      <div className="space-y-3">
        <SkeletonLine className="w-40 h-5" />
        <Skeleton className="h-20 w-full rounded-xl" />
      </div>

      {/* Technical Specs */}
      <div className="space-y-3">
        <SkeletonLine className="w-32 h-5" />
        <div className="bg-card rounded-xl border divide-y overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex justify-between p-3">
              <SkeletonLine className="w-24" />
              <SkeletonLine className="w-20" />
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-16 left-0 right-0 p-3 bg-background/95 backdrop-blur border-t border-x border-border/40 max-w-md mx-auto z-40">
        <Skeleton className="h-12 w-full rounded-xl" />
      </div>
    </div>
  );
}
