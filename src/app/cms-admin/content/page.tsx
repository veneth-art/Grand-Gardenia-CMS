"use client";

import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { StatusBadge } from "../../../components/ui/status-badge";

const items = [
  { title: "SAMPLE title", type: "SAMPLE type", status: "Draft", lastEdited: "IST SAMPLE" },
  { title: "SAMPLE title", type: "SAMPLE type", status: "Pending Review", lastEdited: "IST SAMPLE" },
  { title: "SAMPLE title", type: "SAMPLE type", status: "Published", lastEdited: "IST SAMPLE" },
];

export default function ContentList() {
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
          <h1 className="text-2xl font-bold text-primary">Content</h1>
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
      </div>
    </div>
  );
}
