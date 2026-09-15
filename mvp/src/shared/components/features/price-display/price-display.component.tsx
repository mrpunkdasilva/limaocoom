import { cn } from "@/core/utils"

interface PriceDisplayProps {
  price: number
  size?: "sm" | "md" | "lg"
  showCurrency?: boolean
  className?: string
}

const sizeMap = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg font-semibold",
} as const

function formatPrice(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

function PriceDisplay({
  price,
  size = "md",
  showCurrency = true,
  className,
}: PriceDisplayProps) {
  return (
    <span
      className={cn("font-medium tabular-nums text-foreground", sizeMap[size], className)}
    >
      {showCurrency && "R$ "}
      {formatPrice(price)}
    </span>
  )
}

export { PriceDisplay }
export type { PriceDisplayProps }
