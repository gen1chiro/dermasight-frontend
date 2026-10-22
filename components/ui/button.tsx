import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md font-sans transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-[#4378D8] text-white shadow-inner-white hover:bg-[#3a6bc2] focus-visible:ring-blue-500",
        secondary:
          "bg-zinc-800 text-white shadow-inner-white hover:bg-zinc-700 focus-visible:ring-zinc-400",
        outline:
          "bg-neutral-100 text-stone-900 border border-[#4d4d4d]/40 shadow-[0_3px_6px_0_rgba(0,0,0,0.20),0_3px_6px_2px_rgba(131,131,131,0.24)_inset] hover:bg-neutral-200 focus-visible:ring-neutral-400",
        ghost:
          "hover:text-blue-500 hover:bg-gray-400/20 duration-300 focus-visible:ring-blue-500",
        destructive:
          "bg-red-500 text-white shadow-inner-white hover:bg-red-600 focus-visible:ring-red-500",
      },
      size: {
        sm: "px-3 py-1 text-xs sm:text-sm",
        md: "px-4 text-sm md:text-base py-1",
        lg: "px-8 py-1 text-base xl:text-xl",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export default Button
