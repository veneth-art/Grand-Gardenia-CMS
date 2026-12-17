"use client";

import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { StatusBadge } from "../../../components/ui/status-badge";
import { CMSAdminPage } from "../../../components/cms/admin-layout";

const items = [
  { title: "SAMPLE title", type: "SAMPLE type", status: "Draft", lastEdited: "IST SAMPLE" },
  { title: "SAMPLE title", type: "SAMPLE type", status: "Pending Review", lastEdited: "IST SAMPLE" },
  { title: "SAMPLE title", type: "SAMPLE type", status: "Published", lastEdited: "IST SAMPLE" },
];

export default function ContentList() {
  return (
    <CMSAdminPage title="Content">
      <div className="flex items-center justify-between mb-6">
        <Button asChild>
          <Link href="/cms-admin/content/new">Create new item</Link>
        </Button>
      </div>

      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Search SAMPLE"
          className="rounded-tight border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <select className="rounded-tight border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
          <option>Filter: Content type</option>
        </select>
        <select className="rounded-tight border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
          <option>Filter: Status</option>
        </select>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-input">
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Title</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Type</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Status</th>
                <th className="px-4 py-3 text-left text-muted-foreground font-medium">Last edited</th>
                <th className="px-4 py-3 text-right text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.title} className="border-b border-input">
                  <td className="px-4 py-3">{item.title}</td>
                  <td className="px-4 py-3 text-muted-foreground">{item.type}</td>
                  <td className="px-4 py-3">
                    <StatusBadge variant="default">{item.status}</StatusBadge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{item.lastEdited}</td>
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
    </CMSAdminPage>
  );
}
