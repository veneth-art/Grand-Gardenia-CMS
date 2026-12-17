"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "../../../../components/ui/button";
import { Card } from "../../../../components/ui/card";
import { StatusBadge } from "../../../../components/ui/status-badge";
import { FormField, TextArea } from "../../../../components/ui/form-field";

export default function ReviewDetail() {
  const [status, setStatus] = useState("Pending Review");
  const [isSaving, setIsSaving] = useState(false);

  return (
    <div className="min-h-screen bg-secondary p-6">
      <nav className="flex items-center justify-between mb-6 border-b border-input pb-3">
        <Link
          href="/cms-admin/review"
          className="flex items-center gap-2 rounded-tight p-2 text-muted-foreground hover:bg-accent/10"
        >
          ← Back to queue
        </Link>
      </nav>

      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-2/3">
            <Card>
              <div className="p-6">
                <h2 className="text-lg font-bold text-primary mb-4">Review: SAMPLE TITLE</h2>
                <div className="mb-6 border-b border-input pb-4">
                  <h3 className="text-sm font-semibold mb-2">Content summary / diff</h3>
                  <div className="bg-muted p-4 rounded-tight border border-input text-sm text-muted-foreground">
                    SAMPLE rendered content or changed fields
                  </div>
                </div>
                <Button asChild size="sm">
                  <Link href="/cms-admin/content/preview">Open preview</Link>
                </Button>
              </div>
            </Card>
          </div>

          <div className="lg:w-1/3">
            <Card>
              <div className="p-6">
                <h3 className="text-sm font-semibold mb-4">Decision</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Current status</span>
                    <span className="font-medium">{status}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setStatus("Approved")}>
                      Approve
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setStatus("Returned")}>
                      Return
                    </Button>
                  </div>
                  <FormField
                    label="Comment (required only if approved)"
                    placeholder="SAMPLE comment"
                    name="comment"
                  />
                  <Button
                    type="button"
                    onClick={() => setIsSaving(true)}
                    isLoading={isSaving}
                    disabled={!isSaving}
                    className="w-full"
                  >
                    {isSaving ? "Confirming..." : "Confirm decision"}
                  </Button>
                  {isSaving && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Result state wording PENDING OQ-05.
                    </p>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
