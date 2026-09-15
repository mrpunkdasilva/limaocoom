import { cn } from "@/core/utils"

function Box({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="box"
      className={cn(className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { Box }
