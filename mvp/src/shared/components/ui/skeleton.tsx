import { cn } from "@/core/utils"

function Skeleton({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-md bg-primary/10",
        className
      )}
      {...props}
    />
  )
}

function SkeletonCircle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <Skeleton
      className={cn("size-10 rounded-full", className)}
      {...props}
    />
  )
}

function SkeletonLine({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <Skeleton
      className={cn("h-4 w-full", className)}
      {...props}
    />
  )
}

function SkeletonCard({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton-card"
      className={cn("flex flex-col gap-3", className)}
      {...props}
    >
      <Skeleton className="h-32 w-full rounded-xl" />
      <SkeletonLine className="w-3/4" />
      <SkeletonLine className="w-1/2" />
    </div>
  )
}

export { Skeleton, SkeletonCircle, SkeletonLine, SkeletonCard }
