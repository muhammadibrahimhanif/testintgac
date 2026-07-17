"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 border-border bg-card transition-colors",
      "data-[state=checked]:border-success data-[state=checked]:bg-success",
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator className="text-success-foreground">
      <Check size={16} strokeWidth={3} />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));
Checkbox.displayName = "Checkbox";
