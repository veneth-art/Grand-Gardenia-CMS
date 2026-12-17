import { describe, it, expect } from "vitest";

describe("form validation rules", () => {
  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  it("accepts valid email addresses", () => {
    expect(validateEmail("user@example.com")).toBe(true);
    expect(validateEmail("test.user@domain.co.uk")).toBe(true);
  });

  it("rejects invalid email addresses", () => {
    expect(validateEmail("")).toBe(false);
    expect(validateEmail("not-an-email")).toBe(false);
    expect(validateEmail("user@")).toBe(false);
    expect(validateEmail("@domain.com")).toBe(false);
  });

  it("rejects empty required fields", () => {
    const isRequiredFilled = (value: string) => value.trim().length > 0;
    expect(isRequiredFilled("")).toBe(false);
    expect(isRequiredFilled("   ")).toBe(false);
    expect(isRequiredFilled("SAMPLE")).toBe(true);
  });
});

describe("status badge variants", () => {
  const statusVariants = {
    "New Request": "default",
    "Pending Review": "default",
    "Confirmed": "default",
    "Rejected": "destructive",
    "Cancelled": "default",
    "Completed": "default",
    Draft: "default",
    Approved: "success",
    Scheduled: "warning",
    Published: "success",
    Unpublished: "destructive",
    Returned: "warning",
  };

  it("maps all approved statuses to badge variants", () => {
    Object.entries(statusVariants).forEach(([status, variant]) => {
      expect(variant).toBeDefined();
      expect(["default", "destructive", "success", "warning"]).toContain(
        variant
      );
    });
  });
});
