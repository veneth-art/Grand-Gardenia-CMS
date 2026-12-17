"use client";

import { useState } from "react";
import { Dialog } from "../../../components/ui/dialog";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { FormField } from "../../../components/ui/form-field";

export default function MediaLibrary() {
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const items = [
    { name: "SAMPLE-image-01.jpg", type: "image/jpeg", size: "SAMPLE KB" },
    { name: "SAMPLE-image-02.png", type: "image/png", size: "SAMPLE KB" },
    { name: "SAMPLE-image-03.webp", type: "image/webp", size: "SAMPLE KB" },
  ];

  return (
    <div className="min-h-screen bg-secondary p-6">
      <nav className="flex items-center justify-between mb-6 border-b border-input pb-3">
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold">Grand Gardenia</span>
          <span className="text-xs text-muted-foreground">Environment indicator (D0)</span>
        </div>
        <Button onClick={() => setIsUploadOpen(true)}>Upload</Button>
      </nav>

      <div className="max-w-7xl mx-auto">
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Search SAMPLE"
            className="rounded-tight border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <select className="rounded-tight border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
            <option>Filter: Type</option>
          </select>
        </div>

        <Card>
          <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-6">
            {items.map((item) => (
              <Card key={item.name} className="group">
                <div className="aspect-square overflow-hidden rounded-tight border border-input bg-muted">
                  <img
                    src="/placeholder.svg"
                    alt=""
                    className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                    loading="lazy"
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs text-muted-foreground truncate">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.type}</p>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      </div>

      <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen} title="Upload files">
        <div className="space-y-4">
          <div className="border-2 border-dashed border-input rounded-tight p-8 text-center">
            <p className="text-sm text-muted-foreground mb-2">
              SAMPLE instruction: Choose files or drop here
            </p>
            <Button variant="outline">Choose files</Button>
            <p className="text-xs text-muted-foreground mt-2">
              Allowed types/sizes: SAMPLE PENDING OQ-11/OQ-25
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 border border-input rounded-tight">
              <span className="text-sm">SAMPLE-image-01.jpg</span>
              <span className="text-xs text-success font-medium">Uploading...</span>
            </div>
            <div className="flex items-center justify-between p-2 border border-input rounded-tight">
              <span className="text-sm">SAMPLE-image-02.png</span>
              <span className="text-xs text-destructive font-medium">
                ! SAMPLE error: file exceeds the allowed size
              </span>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
              Cancel
            </Button>
            <Button>Done / Upload</Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
