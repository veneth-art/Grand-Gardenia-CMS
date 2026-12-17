"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { StatusBadge } from "../../../components/ui/status-badge";
import { CMSAdminPage } from "../../../components/cms/admin-layout";

const enquiries = [
  { ref: "S-01", name: "SAMPLE name", received: "IST SAMPLE", status: "Pending Review", lastAction: "SAMPLE" },
  { ref: "S-02", name: "SAMPLE name", received: "IST SAMPLE", status: "New Request", lastAction: "SAMPLE" },
];

export default function EnquiryList() {
  const [statusFilter, setStatusFilter] = useState("");

  return (
    <CMSAdminPage title="Enquiry list">
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Search SAMPLE"
          className="rounded-tight border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-tight border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">Filter: Status</option>
          <option value="New Request">New Request</option>
          <option value="Pending Review">Pending Review</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Rejected">Rejected</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-input">
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Ref</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Name</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Received</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Status</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Last action</th>
                <th className="px-4 py-3 text-right text-muted-foreground font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((enq) => (
                <tr key={enq.ref} className="border-b border-input">
                  <td className="px-4 py-3">{enq.ref}</td>
                  <td className="px-4 py-3">{enq.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{enq.received}</td>
                  <td className="px-4 py-3">
                    <StatusBadge variant="default">{enq.status}</StatusBadge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{enq.lastAction}</td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="outline" size="sm" asChild>
                      <a href={`/cms-admin/enquiries/${enq.ref}`}>View</a>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </CMSAdminPage>
  );
}
