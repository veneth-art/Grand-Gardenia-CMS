"use client";

import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";

export default function AccessDenied() {
  return (
    <div className="min-h-screen bg-secondary p-6">
      <div className="max-w-md mx-auto">
        <Card>
          <div className="p-8 text-center">
            <h1 className="text-2xl font-bold text-primary mb-4">Access denied</h1>
            <p className="text-muted-foreground mb-6">
              Your account does not have permission to view this area.
            </p>
            <div className="flex justify-center gap-3">
              <Link href="/cms-admin/enquiries">
                <Button variant="outline">Go to enquiries</Button>
              </Link>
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
