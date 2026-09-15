import { cn } from "@/core/utils"

interface SpinnerProps extends React.ComponentProps<"div"> {
  size?: "sm" | "md" | "lg"
}

const sizeMap = {
  sm: "size-4 border-2",
  md: "size-6 border-2",
  lg: "size-8 border-3",
} as const

function Spinner({
  size = "md",
  className,
  ...props
}: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Carregando"
      data-slot="spinner"
      className={cn(
        "animate-spin rounded-full border-primary/20 border-t-primary",
        sizeMap[size],
        className
      )}
      {...props}
    >
      <span className="sr-only">Carregando...</span>
    </div>
  )
}

export { Spinner }
