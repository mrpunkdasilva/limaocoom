import { cn } from "@/core/utils"
import { Text } from "@/shared/components/ui/text"
import { Button } from "@/shared/components/ui/button"

interface EmptyProductsProps {
  message?: string
  action?: { label: string; onClick: () => void }
  className?: string
}

function EmptyProducts({
  message = "Nenhum produto encontrado",
  action,
  className,
}: EmptyProductsProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 py-12 text-center",
        className
      )}
      role="status"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-muted-foreground"
        aria-hidden="true"
      >
        <path d="m7.5 4.27 9 5.15" />
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>

      <Text variant="body" className="text-muted-foreground max-w-xs">
        {message}
      </Text>

      {action && (
        <Button variant="outline" size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  )
}

export { EmptyProducts }
export type { EmptyProductsProps }
