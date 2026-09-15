import { cn } from "@/core/utils"

interface HeadingProps extends React.ComponentProps<"h1"> {
  as?: "h1" | "h2" | "h3" | "h4"
  variant?: "h1" | "h2" | "h3" | "h4"
}

const variantMap = {
  h1: "text-2xl font-bold tracking-tight text-foreground",
  h2: "text-xl font-semibold tracking-tight text-foreground",
  h3: "text-lg font-semibold text-foreground",
  h4: "text-base font-medium text-foreground",
} as const

function Heading({
  as: Component = "h1",
  variant = "h1",
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Component
      data-slot="heading"
      data-variant={variant}
      className={cn(variantMap[variant], className)}
      {...props}
    >
      {children}
    </Component>
  )
}

export { Heading }
