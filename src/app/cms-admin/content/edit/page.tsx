"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "../../../../components/ui/button";
import { Card } from "../../../../components/ui/card";
import { StatusBadge } from "../../../../components/ui/status-badge";
import { FormField, TextArea } from "../../../../components/ui/form-field";

export default function ContentEditor() {
  const [status, setStatus] = useState("Draft");
  const [isSaving, setIsSaving] = useState(false);

  return (
    <div className="min-h-screen bg-secondary p-6">
      <nav className="flex items-center justify-between mb-6 border-b border-input pb-3">
        <Link
          href="/cms-admin/content"
          className="flex items-center gap-2 rounded-tight p-2 text-muted-foreground hover:bg-accent/10"
        >
          ← Back to content
        </Link>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 rounded-tight border border-input bg-background px-3 py-1.5 text-sm hover:bg-accent/10">
            <span className="text-muted-foreground">Account</span>
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-2/3">
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h1 className="text-lg font-bold text-primary">
                    Edit: SAMPLE TITLE
                  </h1>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/cms-admin/content/preview">Preview</Link>
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setIsSaving(true)}
                    isLoading={isSaving}
                    disabled={!isSaving}
                  >
                    {isSaving ? "Saving…" : "Save draft"}
                  </Button>
                </div>
                <div className="flex items-center gap-2 mb-6 text-xs text-muted-foreground">
                  <span>Unsaved changes indicator: SAMPLE</span>
                </div>

                <FormField label="Title (required)" placeholder="Page title" name="title" />
                <FormField label="Content type" placeholder="Page" name="content-type" />

                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">
                    Body / block area
                  </label>
                  <TextArea
                    placeholder="Page content goes here"
                    rows={12}
                    name="body"
                  />
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {}}
                >
                  [ Add block ] (only if block editor approved)
                </Button>
              </div>
            </Card>
          </div>

          <div className="lg:w-1/3">
            <Card>
              <div className="p-6">
                <h3 className="text-sm font-semibold mb-4">Status and workflow</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Current status
                    </span>
                    <StatusBadge variant="default">{status}</StatusBadge>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setStatus("Draft")}>
                      Save draft
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setStatus("Pending Review")}>
                      Submit for review
                    </Button>
                  </div>
                  <div className="pt-2 border-t border-input">
                    <p className="text-xs text-muted-foreground">
                      Workflow actions shown only when the approved role matrix permits.
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      SEO metadata (field scope PENDING OQ-11)
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
