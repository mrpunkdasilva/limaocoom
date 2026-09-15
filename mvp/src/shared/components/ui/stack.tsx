import { cn } from "@/core/utils"

interface StackProps extends React.ComponentProps<"div"> {
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10
  direction?: "row" | "column"
}

const gapMap = {
  0: "gap-0",
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  8: "gap-8",
  10: "gap-10",
} as const

function Stack({
  className,
  gap = 4,
  direction = "column",
  children,
  ...props
}: StackProps) {
  return (
    <div
      data-slot="stack"
      className={cn(
        "flex",
        direction === "column" ? "flex-col" : "flex-row",
        gapMap[gap],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { Stack }
