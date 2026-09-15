import { cn } from "@/core/utils"
import { forwardRef } from "react"

const variantMap = {
  body: "text-sm text-foreground",
  caption: "text-xs text-muted-foreground",
  label: "text-sm font-medium text-foreground",
  small: "text-xs text-muted-foreground",
} as const

type TextVariant = keyof typeof variantMap

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: TextVariant
}

const Text = forwardRef<HTMLParagraphElement, TextProps>(
  ({ variant = "body", className, children, ...props }, ref) => {
    return (
      <p
        ref={ref}
        data-slot="text"
        data-variant={variant}
        className={cn(variantMap[variant], className)}
        {...props}
      >
        {children}
      </p>
    )
  }
)

Text.displayName = "Text"

export { Text }
