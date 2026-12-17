"use client";

import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { StatusBadge } from "../../../components/ui/status-badge";

export default function Schedule() {
  return (
    <div className="min-h-screen bg-secondary p-6">
      <nav className="flex items-center justify-between mb-6 border-b border-input pb-3">
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold">Grand Gardenia</span>
          <span className="text-xs text-muted-foreground">Environment indicator (D0)</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-primary">Publication status</h1>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-input">
                  <th className="px-4 py-3 text-left text-muted-foreground font-medium">Title</th>
                  <th className="px-4 py-3 text-left text-muted-foreground font-medium">Status</th>
                  <th className="px-4 py-3 text-left text-muted-foreground font-medium">Scheduled for</th>
                  <th className="px-4 py-3 text-left text-muted-foreground font-medium">Last published</th>
                  <th className="px-4 py-3 text-right text-muted-foreground font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { title: "SAMPLE title", status: "Scheduled", scheduled: "SAMPLE IST", lastPublished: "SAMPLE" },
                  { title: "SAMPLE title", status: "Published", scheduled: "—", lastPublished: "SAMPLE IST" },
                  { title: "SAMPLE title", status: "Unpublished", scheduled: "—", lastPublished: "SAMPLE IST" },
                ].map((item) => (
                  <tr key={item.title} className="border-b border-input">
                    <td className="px-4 py-3">{item.title}</td>
                    <td className="px-4 py-3">
                      <StatusBadge variant="default">{item.status}</StatusBadge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{item.scheduled}</td>
                    <td className="px-4 py-3 text-muted-foreground">{item.lastPublished}</td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="outline" size="sm" asChild>
                        <Link href="/cms-admin/content/edit">Open</Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
