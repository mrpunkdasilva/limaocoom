import { cn } from "@/core/utils"

function Center({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="center"
      className={cn("flex items-center justify-center", className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { Center }
