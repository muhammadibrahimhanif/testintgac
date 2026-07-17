"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

export function SheetContent({
  className,
  children,
  title,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & { title: string }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className="fixed inset-0 z-50 bg-black/40 data-[state=open]:[animation:overlay-fade-in_0.2s_ease-out] data-[state=closed]:[animation:overlay-fade-out_0.15s_ease-in]"
      />
      <DialogPrimitive.Content
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85vh] w-full max-w-md flex-col rounded-t-[1.5rem] border-t border-border bg-card p-4 pb-[calc(env(safe-area-inset-bottom,0px)+1rem)] shadow-soft focus:outline-none",
          "data-[state=open]:[animation:sheet-slide-in_0.25s_cubic-bezier(0.32,0.72,0,1)] data-[state=closed]:[animation:sheet-slide-out_0.2s_ease-in]",
          className
        )}
        {...props}
      >
        <div className="mx-auto mb-3 h-1.5 w-10 shrink-0 rounded-full bg-muted" />
        <div className="mb-3 flex items-center justify-between">
          <DialogPrimitive.Title className="text-[16px] font-bold text-foreground">
            {title}
          </DialogPrimitive.Title>
          <DialogPrimitive.Close className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted">
            <X size={18} />
          </DialogPrimitive.Close>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
