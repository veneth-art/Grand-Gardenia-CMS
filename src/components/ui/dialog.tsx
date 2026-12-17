"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  children: React.ReactNode;
}

export function Dialog({
  open,
  onOpenChange,
  title,
  children,
}: DialogProps) {
  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      <div
        className={cn(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg rounded-tight",
          title ? "sm:rounded-lg" : ""
        )}
        role="dialog"
        aria-modal="true"
      >
        {title && (
          <div className="flex flex-col space-y-1.5 text-center sm:text-left">
            <h3
              className={cn(
                "text-xl font-semibold leading-none tracking-tight",
                title ? "" : "text-primary"
              )}
            >
              {title}
            </h3>
          </div>
        )}
        <div className="py-4">{children}</div>
        <div className="flex justify-end">
          <button
            type="button"
            className={cn(
              "inline-flex items-center justify-center rounded-tight border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent/10 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
              "text-primary"
            )}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </button>
        </div>
      </div>
    </>
  );
}
