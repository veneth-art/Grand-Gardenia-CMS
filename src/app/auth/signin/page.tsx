"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { FormField } from "../../../components/ui/form-field";
import { Card } from "../../../components/ui/card";

export default function SignIn() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      // Simulate auth flow
      setIsSubmitting(false);
    } catch {
      setError("Sign in failed. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="flex min-h-screen items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <div className="flex flex-col items-center space-y-2 p-8">
            <span className="text-xl font-bold">Grand Gardenia</span>
            <h2 className="text-2xl font-bold text-primary">Staff sign in</h2>
            <p className="text-sm text-muted-foreground">
              Only authorised staff may access this system.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-4">
            {error && (
              <div className="rounded-tight border border-destructive bg-destructive/5 p-3">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <FormField
              label="Email address"
              type="email"
              placeholder="SAMPLE email"
              required
              name="email"
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                label="Password"
                type="password"
                placeholder="••••••••"
                required
                name="password"
              />
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-tight border border-input bg-background px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent/50"
              >
                Show password
              </button>
            </div>
            <Button type="submit" isLoading={isSubmitting} className="w-full">
              Sign in
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => {}}
            >
              Continue with Google
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              {"------------ or ------------"}
            </p>
          </form>

          <div className="border-t border-input pt-6 pb-8 text-center">
            <Link
              href="/auth/help"
              className="text-sm text-accent hover:underline"
            >
              Help / trouble signing in?
            </Link>
          </div>
        </Card>
      </main>
    </div>
  );
}
