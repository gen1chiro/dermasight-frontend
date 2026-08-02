import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md font-sans transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-[#4378D8] text-white border border-white/40 shadow-[0_3px_6px_0_rgba(0,0,0,0.20),0_3px_6px_2px_rgba(255,255,255,0.24)_inset] hover:bg-[#3a6bc2] focus-visible:ring-blue-500",
        secondary:
          "bg-zinc-800 text-white border border-white/40 shadow-[0_3px_6px_0_rgba(0,0,0,0.20),0_3px_6px_2px_rgba(255,255,255,0.24)_inset] hover:bg-zinc-700 focus-visible:ring-zinc-400",
        outline:
          "bg-neutral-100 text-stone-900 border border-[#4d4d4d]/40 shadow-[0_3px_6px_0_rgba(0,0,0,0.20),0_3px_6px_2px_rgba(131,131,131,0.24)_inset] hover:bg-neutral-200 focus-visible:ring-neutral-400",
        destructive:
          "bg-red-500 text-white border border-white/40 shadow-[0_3px_6px_0_rgba(0,0,0,0.20),0_3px_6px_2px_rgba(255,255,255,0.24)_inset] hover:bg-red-600 focus-visible:ring-red-500",
      },
      size: {
        sm: "px-3 py-1 text-sm",
        md: "px-4 text-sm",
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

const Button = ({ className, variant, size, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export default Button