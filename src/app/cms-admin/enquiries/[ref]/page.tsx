"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "../../../../components/ui/button";
import { Card } from "../../../../components/ui/card";
import { StatusBadge } from "../../../../components/ui/status-badge";
import { FormField } from "../../../../components/ui/form-field";

export default function EnquiryDetail() {
  const [status, setStatus] = useState("Pending Review");
  const [isSaving, setIsSaving] = useState(false);

  const statuses = ["New Request", "Pending Review", "Confirmed", "Rejected", "Cancelled", "Completed"];

  return (
    <div className="min-h-screen bg-secondary p-6">
      <nav className="flex items-center justify-between mb-6 border-b border-input pb-3">
        <Link
          href="/cms-admin/enquiries"
          className="flex items-center gap-2 rounded-tight p-2 text-muted-foreground hover:bg-accent/10"
        >
          ← Back to list
        </Link>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 rounded-tight border border-input bg-background px-3 py-1.5 text-sm hover:bg-accent/10">
            <span className="text-muted-foreground">Account</span>
          </button>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-1/2">
            <Card>
              <div className="p-6">
                <h2 className="text-lg font-bold text-primary mb-4">Enquiry S-01</h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Submitted: IST SAMPLE
                </p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Status</span>
                    <StatusBadge variant="default">{status}</StatusBadge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Submitted by</span>
                    <span className="text-sm font-medium">SAMPLE name</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Email</span>
                    <span className="text-sm font-medium">SAMPLE email</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Phone</span>
                    <span className="text-sm font-medium">SAMPLE phone</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Preferred dates</span>
                    <span className="text-sm font-medium">SAMPLE dates</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Guests</span>
                    <span className="text-sm font-medium">SAMPLE guests</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Room interest</span>
                    <span className="text-sm font-medium">SAMPLE room type</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="mt-6">
              <div className="p-6">
                <h3 className="text-sm font-semibold mb-4">Message / requirements</h3>
                <div className="bg-muted p-4 rounded-tight border border-input text-sm text-muted-foreground">
                  SAMPLE message content
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:w-1/2">
            <Card>
              <div className="p-6">
                <h3 className="text-sm font-semibold mb-4">Status and actions</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Current status</span>
                    <span className="font-medium">{status}</span>
                  </div>
                  <FormField
                    label="Change status"
                    placeholder="Select status"
                    name="status"
                    onChange={(e) => setStatus(e.target.value)}
                  />
                  <FormField
                    label="Reason / note (optional)"
                    placeholder="SAMPLE reason"
                    name="reason"
                  />
                  <Button
                    type="button"
                    onClick={() => setIsSaving(true)}
                    isLoading={isSaving}
                    className="w-full"
                  >
                    Save status change
                  </Button>
                  {isSaving && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Saving... Status changes are not shown optimistically — confirmed after server response.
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
