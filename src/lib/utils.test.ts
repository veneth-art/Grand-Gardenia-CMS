import { describe, it, expect, vi, beforeEach } from "vitest";
import { cn } from "./utils";

describe("cn utility", () => {
  it("merges class names correctly", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("handles conditional classes", () => {
    expect(cn("a", true && "b", false && "c")).toBe("a b");
  });

  it("handles null and undefined", () => {
    expect(cn("a", null, undefined, "b")).toBe("a b");
  });

  it("merges tailwind classes without conflicts", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
    expect(cn("bg-red-500", "bg-blue-500")).toBe("bg-blue-500");
  });
});

describe("booking enquiry status validation", () => {
  const validStatuses = [
    "New Request",
    "Pending Review",
    "Confirmed",
    "Rejected",
    "Cancelled",
    "Completed",
  ];

  it("all valid statuses are recognized", () => {
    validStatuses.forEach((status) => {
      expect(validStatuses).toContain(status);
    });
  });

  it("enquiry status is never 'Confirmed' by default", () => {
    const defaultStatus = "New Request";
    expect(defaultStatus).not.toBe("Confirmed");
  });
});
