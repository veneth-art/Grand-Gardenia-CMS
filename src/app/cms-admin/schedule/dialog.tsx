"use client";

import { useState } from "react";
import { Dialog } from "../../../components/ui/dialog";
import { Button } from "../../../components/ui/button";
import { FormField } from "../../../components/ui/form-field";

export default function ScheduleDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Schedule publication</Button>

      <Dialog
        open={isOpen}
        onOpenChange={setIsOpen}
        title="Schedule publication — SAMPLE TITLE"
      >
        <FormField
          label="Publication date"
          type="date"
          placeholder="SAMPLE date picker"
          name="date"
        />
        <div className="flex items-center gap-2">
          <FormField
            label="Publication time"
            type="time"
            placeholder="SAMPLE time picker"
            name="time"
          />
          <span className="text-xs text-muted-foreground">Timezone: IST</span>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          NOTE: date/time rules PENDING OQ-05
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={() => setIsSaving(true)}
            isLoading={isSaving}
            disabled={!isSaving}
          >
            {isSaving ? "Saving..." : "Schedule / Save"}
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
