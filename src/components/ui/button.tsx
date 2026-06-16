import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-[2px] border border-transparent bg-clip-padding font-sans text-xs font-medium uppercase tracking-[0.18em] whitespace-nowrap transition-all duration-300 outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        default:
          "bg-ink text-ivory hover:bg-ink/85 [a]:hover:bg-ink/85",
        outline:
          "border-ink/70 bg-transparent text-ink hover:bg-ink hover:text-ivory aria-expanded:bg-ink aria-expanded:text-ivory",
        secondary:
          "bg-champagne text-ink hover:bg-champagne/80",
        ghost:
          "bg-transparent text-ink hover:bg-ink/5",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link:
          "text-ink underline-offset-[6px] decoration-[1px] hover:underline px-0 h-auto tracking-[0.18em]",
        editorial:
          "border-b border-ink/60 rounded-none bg-transparent text-ink px-0 pb-1 hover:border-rose hover:text-ink/80 gap-3 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-1",
        rose:
          "bg-rose text-ink hover:bg-rose/85",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4 text-[10px] tracking-[0.22em]",
        lg: "h-13 px-9 text-[13px] tracking-[0.22em]",
        xs: "h-7 px-3 text-[10px] tracking-[0.22em]",
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
        "icon-xs": "size-6",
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
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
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

export { Button, buttonVariants }
