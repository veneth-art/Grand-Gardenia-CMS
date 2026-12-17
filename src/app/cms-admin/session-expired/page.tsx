"use client";

import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";

export default function SessionExpired() {
  return (
    <div className="min-h-screen bg-secondary p-6">
      <div className="max-w-md mx-auto">
        <Card>
          <div className="p-8 text-center">
            <h1 className="text-2xl font-bold text-primary mb-4">Session expired</h1>
            <p className="text-muted-foreground mb-6">
              Your session has ended for security. Please sign in again to continue.
            </p>
            <div className="flex justify-center">
              <Link href="/auth/signin">
                <Button>Sign in again</Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
