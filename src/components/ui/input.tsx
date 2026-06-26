import * as React from "react"

import { cn } from "@/lib/utils"

function Input({
  className,
  type,
  ...props
}: Readonly<React.ComponentProps<"input">>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full min-w-0 border-2 border-border bg-background px-3 py-2 text-sm font-medium shadow-neo-sm transition-all outline-none",
        "selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground/70",
        "focus-visible:-translate-x-px focus-visible:-translate-y-px focus-visible:shadow-neo",
        "file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-bold",
        "disabled:pointer-events-none disabled:border-[#727272] disabled:bg-[#d4d4d4] disabled:text-[#676767] disabled:shadow-none",
        "aria-invalid:border-destructive aria-invalid:shadow-neo-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
