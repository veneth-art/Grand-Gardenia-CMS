"use client";

import { useState } from "react";
import { Header } from "../../components/navigation/header";
import { Footer } from "../../components/navigation/footer";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { FormField, TextArea, ErrorSummary } from "../../components/ui/form-field";
import { createEnquiry } from "../../lib/supabase-queries";

export default function Booking() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<{ field: string; message: string }[] | null>(null);
  const [success, setSuccess] = useState(false);
  const [enquiryRef, setEnquiryRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);
    setFormErrors(null);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const dates = formData.get("dates") as string;
    const guests = formData.get("guests") as string;
    const roomInterest = formData.get("room-interest") as string;
    const message = formData.get("message") as string;

    // Client-side validation (INTX-03)
    const errors: { field: string; message: string }[] = [];
    if (!name.trim()) errors.push({ field: "name", message: "Enter your name" });
    if (!email.trim()) errors.push({ field: "email", message: "Enter a valid email address" });
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push({ field: "email", message: "Enter a valid email address" });
    }

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await createEnquiry({
        name,
        email,
        phone: phone || undefined,
        dates: dates || undefined,
        guests: guests || undefined,
        roomInterest: roomInterest || undefined,
        message: message || undefined,
        status: "New Request",
      });
      setEnquiryRef(result.ref);
      setSuccess(true);
    } catch {
      setSubmissionError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="px-4 py-8">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-tight focus:bg-background focus:px-4 focus:py-2 focus:font-semibold focus:ring-2 focus:ring-ring"
        >
          Skip to main content
        </a>

        <div className="max-w-2xl mx-auto">
          <Card>
            <div className="p-6">
              <h1 className="text-2xl font-bold text-primary">Booking enquiry</h1>
              <div className="mt-4 rounded-tight border border-warning bg-warning/10 p-4">
                <p className="text-sm">
                  Important: This is an enquiry, not a confirmed booking. No payment is taken online.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {formErrors && <ErrorSummary errors={formErrors} />}
                {submissionError && (
                  <div className="rounded-tight border border-destructive bg-destructive/5 p-4">
                    <p className="text-sm text-destructive">{submissionError}</p>
                  </div>
                )}

                <div className="grid gap-4 md:grid-cols-2">
                  <FormField
                    label="Name"
                    placeholder="John Smith"
                    required
                    name="name"
                  />
                  <FormField
                    label="Email"
                    type="email"
                    placeholder="john.smith@example.com"
                    required
                    name="email"
                  />
                  <FormField
                    label="Phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    name="phone"
                  />
                  <FormField
                    label="Preferred dates"
                    type="text"
                    placeholder="Dec 20-25, 2026"
                    name="dates"
                  />
                  <FormField
                    label="Guests"
                    type="number"
                    placeholder="2"
                    name="guests"
                  />
                  <FormField
                    label="Room interest"
                    placeholder="Standard double room"
                    name="room-interest"
                  />
                </div>

                <TextArea
                  label="Message / requirements"
                  placeholder="Any special requests or accessibility needs"
                  rows={4}
                  name="message"
                />

                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    required
                    className="rounded-tight border-input text-accent focus:ring-accent"
                  />
                  <label htmlFor="consent" className="text-sm text-muted-foreground">
                    I agree to the privacy notice and enquiry terms
                  </label>
                </div>

                <Button type="submit" isLoading={isSubmitting} className="w-full">
                  Submit enquiry
                </Button>
              </form>
            </div>
          </Card>

          {success && (
            <Card className="mt-6">
              <div className="p-6">
                <h2 className="text-xl font-bold text-primary">Enquiry received</h2>
                <div className="mt-4 rounded-tight border border-success bg-success/10 p-4">
                  <p className="text-sm">
                    Reference: {enquiryRef || "ENQ-0001"} (booking reference)
                  </p>
                  <p className="text-sm mt-2">
                    This is NOT a confirmed booking. No payment has been taken.
                    A member of staff will review your enquiry.
                  </p>
                </div>
                <div className="mt-6 flex gap-2">
                  <Button asChild variant="outline">
                    <a href="/">Back to Home</a>
                  </Button>
                  <Button asChild>
                    <a href="/booking">Submit another enquiry</a>
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
