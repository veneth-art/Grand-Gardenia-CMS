"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CMSAdminLayoutProps {
  children: React.ReactNode;
}

export function CMSAdminLayout({ children }: CMSAdminLayoutProps) {
  return (
    <div className="min-h-screen bg-secondary">
      {children}
    </div>
  );
}

export interface CMSAdminHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function CMSAdminHeader({ title, subtitle, action }: CMSAdminHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6 border-b border-input pb-3">
      <div className="flex items-center gap-4">
        <span className="text-xl font-bold">Grand Gardenia</span>
        <span className="text-xs text-muted-foreground">Environment indicator (D0)</span>
      </div>
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 rounded-tight border border-input bg-background px-3 py-1.5 text-sm hover:bg-accent/10">
          <span className="text-muted-foreground">Account</span>
        </button>
        {action}
      </div>
    </div>
  );
}

export interface CMSAdminPageProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function CMSAdminPage({ title, subtitle, children }: CMSAdminPageProps) {
  return (
    <div className="min-h-screen bg-secondary p-6">
      <CMSAdminHeader title={title} subtitle={subtitle} />
      <div className="max-w-7xl mx-auto">{children}</div>
    </div>
  );
}
