import { cn } from "@/core/utils"

interface FlexProps extends React.ComponentProps<"div"> {
  direction?: "row" | "column" | "row-reverse" | "column-reverse"
  align?: "start" | "center" | "end" | "stretch" | "baseline"
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly"
  wrap?: "nowrap" | "wrap" | "wrap-reverse"
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10
}

const directionMap = {
  row: "flex-row",
  column: "flex-col",
  "row-reverse": "flex-row-reverse",
  "column-reverse": "flex-col-reverse",
} as const

const alignMap = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
} as const

const justifyMap = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
} as const

const wrapMap = {
  nowrap: "flex-nowrap",
  wrap: "flex-wrap",
  "wrap-reverse": "flex-wrap-reverse",
} as const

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

function Flex({
  className,
  direction,
  align,
  justify,
  wrap,
  gap,
  children,
  ...props
}: FlexProps) {
  return (
    <div
      data-slot="flex"
      className={cn(
        "flex",
        direction && directionMap[direction],
        align && alignMap[align],
        justify && justifyMap[justify],
        wrap && wrapMap[wrap],
        gap !== undefined && gapMap[gap],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { Flex }
