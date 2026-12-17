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
      <h1 className="text-2xl font-bold text-primary">Content Editor</h1>
    </div>
  );
}
