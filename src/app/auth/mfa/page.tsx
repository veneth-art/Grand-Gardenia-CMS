"use client";

import { useState } from "react";
import { Button } from "../../../components/ui/button";
import { FormField } from "../../../components/ui/form-field";
import { Card } from "../../../components/ui/card";

export default function MFA() {
  const [step, setStep] = useState("challenge");
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="flex min-h-screen items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <div className="flex flex-col items-center space-y-2 p-8">
            <h2 className="text-2xl font-bold text-primary">
              {step === "challenge" ? "Verify it's you" : "Set up verification"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {step === "challenge"
                ? "SAMPLE instruction: Enter the verification code from your chosen method."
                : "SAMPLE instruction: Choose your verification method and complete setup."}
            </p>
            <p className="text-xs text-muted-foreground">
              Methods PENDING OQ-06 - no method names assumed
            </p>
          </div>

          <form className="p-8 space-y-4">
            {step === "challenge" ? (
              <FormField
                label="Verification code"
                type="text"
                maxLength={6}
                placeholder="SAMPLE code"
                required
                name="code"
              />
            ) : (
              <>
                <FormField
                  label="Verification method"
                  placeholder="SAMPLE method"
                  required
                  name="method"
                />
                <FormField
                  label="Verification code"
                  type="text"
                  placeholder="SAMPLE code"
                  required
                  name="code"
                />
              </>
            )}

            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(step === "challenge" ? "enroll" : "challenge")}
              >
                {step === "challenge" ? "Set up verification" : "Back to challenge"}
              </Button>
              <Button type="submit" isLoading={isSubmitting} className="w-48">
                {step === "challenge" ? "Verify" : "Continue"}
              </Button>
            </div>
            <p className="text-xs text-center text-muted-foreground mt-2">
              Resend / try another method (PENDING OQ-06 / OQ-07)
            </p>
          </form>
        </Card>
      </main>
    </div>
  );
}
