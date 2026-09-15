import { cn } from "@/core/utils"
import { Badge } from "@/shared/components/ui/badge"

interface CategoryBadgeProps {
  name: string
  iconName?: string
  selected?: boolean
  onClick?: () => void
  className?: string
}

function CategoryBadge({
  name,
  selected = false,
  onClick,
  className,
}: CategoryBadgeProps) {
  const isClickable = !!onClick

  return (
    <Badge
      variant={selected ? "default" : "outline"}
      className={cn(
        "cursor-pointer select-none transition-colors",
        selected && "bg-primary text-primary-foreground",
        !selected && "hover:bg-muted",
        className
      )}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (isClickable && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault()
          onClick?.()
        }
      }}
      aria-pressed={isClickable ? selected : undefined}
      aria-label={`Categoria: ${name}${selected ? " (selecionada)" : ""}`}
    >
      {name}
    </Badge>
  )
}

export { CategoryBadge }
export type { CategoryBadgeProps }
