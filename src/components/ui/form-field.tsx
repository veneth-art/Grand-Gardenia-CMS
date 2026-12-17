"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface FormFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
}

export function FormField({
  label,
  error,
  required,
  className,
  id,
  ...props
}: FormFieldProps) {
  const fieldId = id || React.useId();

  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <label
          htmlFor={fieldId}
          className="text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          {label} {required && <span className="text-destructive">*</span>}
        </label>
      )}
      <input
        id={fieldId}
        className={cn(
          "flex h-10 w-full rounded-tight border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-destructive focus-visible:ring-destructive",
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  );
}

export interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  required?: boolean;
}

export function TextArea({
  label,
  error,
  required,
  className,
  id,
  ...props
}: TextAreaProps) {
  const fieldId = id || React.useId();

  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <label
          htmlFor={fieldId}
          className="text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          {label} {required && <span className="text-destructive">*</span>}
        </label>
      )}
      <textarea
        id={fieldId}
        className={cn(
          "flex w-full rounded-tight border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-destructive focus-visible:ring-destructive",
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  );
}

export function ErrorSummary({
  errors,
}: {
  errors: { field: string; message: string }[];
}) {
  if (!errors || errors.length === 0) return null;

  return (
    <div className="rounded-tight border border-destructive bg-destructive/5 p-4">
      <h3 className="text-sm font-semibold text-destructive">
        Please correct the following:
      </h3>
      <ul className="mt-1 text-sm text-destructive list-disc list-inside space-y-1">
        {errors.map((e, i) => (
          <li key={i}>{e.message}</li>
        ))}
      </ul>
    </div>
  );
}
