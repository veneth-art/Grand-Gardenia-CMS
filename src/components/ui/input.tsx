"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
  helperText?: string;
}

export function Input({
  label,
  error,
  required,
  helperText,
  className,
  id,
  ...props
}: InputProps) {
  const fieldId = id || React.useId();

  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <label
          htmlFor={fieldId}
          className="text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          {label} {required && <span className="text-destructive ml-1">*</span>}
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
      {error && <p className="text-sm text-destructive">{error}</p>}
      {helperText && !error && (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      )}
    </div>
  );
}

export interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  required?: boolean;
  helperText?: string;
  rows?: number;
}

export function TextArea({
  label,
  error,
  required,
  helperText,
  rows,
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
          {label} {required && <span className="text-destructive ml-1">*</span>}
        </label>
      )}
      <textarea
        id={fieldId}
        rows={rows}
        className={cn(
          "flex w-full rounded-tight border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-destructive focus-visible:ring-destructive",
          className
        )}
        {...props}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
      {helperText && !error && (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      )}
    </div>
  );
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  required?: boolean;
  helperText?: string;
}

export function Select({
  label,
  error,
  required,
  helperText,
  className,
  id,
  ...props
}: SelectProps) {
  const fieldId = id || React.useId();

  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <label
          htmlFor={fieldId}
          className="text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          {label} {required && <span className="text-destructive ml-1">*</span>}
        </label>
      )}
      <select
        id={fieldId}
        className={cn(
          "flex h-10 w-full rounded-tight border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-destructive focus-visible:ring-destructive",
          className
        )}
        {...props}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
      {helperText && !error && (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      )}
    </div>
  );
}

export interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
}

export function Checkbox({
  label,
  error,
  required,
  className,
  id,
  ...props
}: CheckboxProps) {
  const fieldId = id || React.useId();

  return (
    <div className={cn("flex items-start gap-2", className)}>
      <input
        id={fieldId}
        type="checkbox"
        className={cn(
          "rounded-tight border-input bg-background text-accent focus:ring-accent focus:ring-1",
          error && "border-destructive",
          className
        )}
        {...props}
      />
      <label
        htmlFor={fieldId}
        className="text-sm text-muted-foreground cursor-pointer select-none"
      >
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={cn("text-sm font-semibold leading-none", className)}
      {...props}
    />
  );
}

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "destructive" | "success" | "warning";
}

export function Alert({
  variant = "default",
  className,
  ...props
}: AlertProps) {
  const variants = {
    default: "bg-background text-primary border border-input",
    destructive: "bg-destructive/5 text-destructive border border-destructive/50",
    success: "bg-success/5 text-success border border-success/50",
    warning: "bg-warning/5 text-warning border border-warning/50",
  };

  return (
    <div
      className={cn(
        "relative rounded-tight border p-4",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-tight bg-muted",
        className
      )}
    />
  );
}

export interface AvatarProps extends React.HTMLAttributes<HTMLImageElement> {
  src: string;
  alt?: string;
  size?: "sm" | "md" | "lg";
}

export function Avatar({ src, alt, size = "md", className }: AvatarProps) {
  const sizes = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };

  return (
    <img
      src={src}
      alt={alt}
      className={cn(
        "rounded-full object-cover",
        sizes[size],
        className
      )}
    />
  );
}
