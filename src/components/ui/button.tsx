import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  // Base: thick black border, hard offset shadow, and the signature press
  // interaction — lift on hover, sink into the shadow on active.
  "group/button inline-flex shrink-0 items-center justify-center gap-2 border-2 border-border bg-clip-padding font-bold whitespace-nowrap shadow-neo transition-all outline-none select-none hover:-translate-x-px hover:-translate-y-px hover:shadow-neo-lg focus-visible:ring-4 focus-visible:ring-ring/40 active:translate-x-1 active:translate-y-1 active:shadow-none disabled:pointer-events-none disabled:translate-x-0 disabled:translate-y-0 disabled:border-[#727272] disabled:bg-[#d4d4d4] disabled:text-[#676767] disabled:shadow-none aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:brightness-95",
        secondary: "bg-secondary text-secondary-foreground hover:brightness-95",
        violet:
          "bg-violet-200 text-black hover:bg-violet-300 active:bg-violet-400",
        pink: "bg-pink-200 text-black hover:bg-pink-300 active:bg-pink-400",
        red: "bg-red-200 text-black hover:bg-red-300 active:bg-red-400",
        orange:
          "bg-orange-200 text-black hover:bg-orange-300 active:bg-orange-400",
        yellow:
          "bg-yellow-300 text-black hover:bg-yellow-400 active:bg-yellow-400",
        lime: "bg-lime-200 text-black hover:bg-lime-300 active:bg-lime-400",
        cyan: "bg-cyan-200 text-black hover:bg-cyan-300 active:bg-cyan-400",
        destructive:
          "bg-destructive text-black hover:bg-red-300 active:bg-red-400",
        outline: "bg-background text-foreground hover:bg-muted",
        ghost:
          "border-transparent shadow-none hover:translate-x-0 hover:translate-y-0 hover:border-border hover:bg-muted hover:shadow-neo-sm active:translate-x-0 active:translate-y-0 active:bg-muted",
        link: "border-transparent bg-transparent text-foreground underline-offset-4 shadow-none hover:translate-x-0 hover:translate-y-0 hover:underline hover:shadow-none active:translate-x-0 active:translate-y-0",
      },
      size: {
        default: "h-11 gap-2 px-5 text-sm",
        xs: "h-8 gap-1 px-3 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 gap-1.5 px-4 text-sm",
        lg: "h-14 gap-2 px-6 text-base [&_svg:not([class*='size-'])]:size-5",
        icon: "size-11",
        "icon-xs": "size-8 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9",
        "icon-lg": "size-14 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: Readonly<
  React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
      asChild?: boolean
    }
>) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants }
