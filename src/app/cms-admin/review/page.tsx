"use client";

import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { StatusBadge } from "../../../components/ui/status-badge";
import { CMSAdminPage } from "../../../components/cms/admin-layout";

const items = [
  { title: "SAMPLE title", type: "SAMPLE type", submittedBy: "SAMPLE name", submittedAt: "IST SAMPLE" },
  { title: "SAMPLE title", type: "SAMPLE type", submittedBy: "SAMPLE name", submittedAt: "IST SAMPLE" },
];

export default function ReviewQueue() {
  return (
    <CMSAdminPage title="Pending Review queue">
      <div className="flex gap-2 mb-6">
        <select className="rounded-tight border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
          <option>Filter: Content type</option>
        </select>
        <select className="rounded-tight border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
          <option>Sort v</option>
        </select>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-input">
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Title</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Type</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Submitted by</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Submitted at</th>
                <th className="px-4 py-3 text-right text-muted-foreground font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.title} className="border-b border-input">
                  <td className="px-4 py-3">{item.title}</td>
                  <td className="px-4 py-3 text-muted-foreground">{item.type}</td>
                  <td className="px-4 py-3 text-muted-foreground">{item.submittedBy}</td>
                  <td className="px-4 py-3 text-muted-foreground">{item.submittedAt}</td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/cms-admin/review/edit">Review</Link>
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
