"use client";

import type { ComponentProps } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetTitle = Dialog.Title;
export const SheetDescription = Dialog.Description;

export function SheetContent({ children, className, ...props }: ComponentProps<typeof Dialog.Content>) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/50" />
      <Dialog.Content
        data-slot="sheet-content"
        className={cn("fixed inset-y-0 right-0 z-50 w-[min(90%,24rem)] overflow-y-auto bg-background px-6 py-5", className)}
        {...props}
      >
        {children}
        <Dialog.Close className="absolute top-4 right-4 grid size-12 place-items-center rounded-lg hover:bg-muted">
          <X aria-hidden />
          <span className="sr-only">Close menu</span>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
