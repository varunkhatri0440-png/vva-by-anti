"use client";
import type { ServiceDivisionId } from "@/lib/data/services";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { EnquirySuccess } from "@/components/forms/EnquirySuccess";
import { FloatingField } from "@/components/forms/FloatingField";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { trackEvent } from "@/lib/analytics";
import {
  DIVISION_OPTIONS,
  enquirySchema,
  PROPERTY_TYPES,
  type EnquiryInput,
} from "@/lib/enquirySchema";

interface ProjectBriefFormProps {
  turnstileSiteKey?: string;
  initialDivision?: ServiceDivisionId;
}

const TOTAL_STEPS = 3;

export function ProjectBriefForm({
  turnstileSiteKey,
  initialDivision,
}: ProjectBriefFormProps) {
  const mountedAtRef = useRef<number>(0);
  const startedTrackedRef = useRef(false);
  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const {
    register,
    trigger,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      formType: "brief",
      division: initialDivision ?? "integrated",
      propertyType: PROPERTY_TYPES[0],
      approxAreaSqFt: "",
      timelineNote: "",
      message: "",
      name: "",
      email: "",
      phone: "",
      city: "",
      websiteUrl: "",
      startedAt: 1,
    },
  });

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  function markFormStart() {
    if (startedTrackedRef.current) return;
    startedTrackedRef.current = true;
    trackEvent("form_start", {
      page: "contact",
      ctaLocation: "project_brief",
      formType: "project_brief",
    });
  }

  async function nextStep() {
    if (step === 1) {
      const valid = await trigger(["division", "propertyType"]);
      if (valid) setStep(2);
    } else if (step === 2) {
      const valid = await trigger(["city", "message"]);
      if (valid) setStep(3);
    }
  }

  async function onSubmit(values: EnquiryInput) {
    setSubmitError(null);
    const params = new URLSearchParams(window.location.search);

    const payload: EnquiryInput = {
      ...values,
      formType: "brief",
      startedAt: mountedAtRef.current || Date.now() - 2000,
      sourceUrl: window.location.href,
      utmSource: params.get("utm_source") ?? undefined,
      utmMedium: params.get("utm_medium") ?? undefined,
      utmCampaign: params.get("utm_campaign") ?? undefined,
    };

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await response.json()) as {
        ok: boolean;
        referenceId?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !json.ok) {
        setSubmitError(
          json.error ?? "Unable to submit brief. Please review your fields.",
        );
        return;
      }

      trackEvent("submit_project_brief", {
        page: "contact",
        ctaLocation: "project_brief",
        formType: "project_brief",
      });

      setSubmittedResult({
        referenceId: json.referenceId ?? "VVA",
        message:
          json.message ??
          "Thank you. Your project brief has been received by VVA Interiors & Architects.",
      });
    } catch {
      setSubmitError("Network issue while submitting brief. Please retry.");
    }
  }

  if (submittedResult) {
    return (
      <EnquirySuccess
        referenceId={submittedResult.referenceId}
        message={submittedResult.message}
        onReset={() => {
          reset();
          setStep(1);
          mountedAtRef.current = Date.now();
          setSubmittedResult(null);
        }}
      />
    );
  }

  return (
    <form
      onSubmit={(e) => {
        void handleSubmit(onSubmit)(e);
      }}
      onFocus={markFormStart}
      noValidate
      className="space-y-8"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="brief-websiteUrl">Leave this field empty</label>
        <input
          id="brief-websiteUrl"
          tabIndex={-1}
          autoComplete="off"
          {...register("websiteUrl")}
        />
      </div>

      {/* M23 Guided Step Progress */}
      <div>
        <div className="text-forest/75 flex items-center justify-between text-xs tracking-[0.16em] uppercase">
          <span>
            Step 0{step} of 0{TOTAL_STEPS}
          </span>
          <span>
            {step === 1
              ? "Scope & Property"
              : step === 2
                ? "Site Context & Brief"
                : "Your Contact Details"}
          </span>
        </div>
        <div className="bg-forest/15 mt-3 h-px w-full overflow-hidden">
          <div
            className="bg-gold h-full origin-left transition-transform duration-500 will-change-transform"
            style={{ transform: `scaleX(${step / TOTAL_STEPS})` }}
          />
        </div>
      </div>

      {step === 1 ? (
        <div className="space-y-6">
          <FloatingField
            as="select"
            id="brief-division"
            label="Primary Discipline"
            required
            error={errors.division?.message}
            {...register("division")}
          >
            {DIVISION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </FloatingField>

          <FloatingField
            as="select"
            id="brief-propertyType"
            label="Property Typology"
            required
            error={errors.propertyType?.message}
            {...register("propertyType")}
          >
            {PROPERTY_TYPES.map((typeLabel) => (
              <option key={typeLabel} value={typeLabel}>
                {typeLabel}
              </option>
            ))}
          </FloatingField>

          <FloatingField
            id="brief-area"
            label="Approximate Area (Sq Ft, Optional)"
            placeholder="e.g., 3,800 sq ft"
            error={errors.approxAreaSqFt?.message}
            {...register("approxAreaSqFt")}
          />

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                void nextStep();
              }}
              className="bg-forest hover:bg-forest/90 focus-visible:outline-forest px-8 py-4 text-xs tracking-[0.18em] text-white uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Continue to Site Context &rarr;
            </button>
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="space-y-6">
          <FloatingField
            id="brief-city"
            label="Site City / Location"
            required
            placeholder="e.g., Bengaluru"
            error={errors.city?.message}
            {...register("city")}
          />

          <FloatingField
            id="brief-timelineNote"
            label="Target Readiness Window (Optional)"
            placeholder="e.g., Site possession in Q3"
            error={errors.timelineNote?.message}
            {...register("timelineNote")}
          />

          <FloatingField
            as="textarea"
            id="brief-message"
            label="Architectural & Spatial Brief"
            required
            placeholder="Share room requirements, site state (bare shell / plot / existing home), and design aspirations..."
            error={errors.message?.message}
            {...register("message")}
          />

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="border-forest/30 hover:border-forest focus-visible:outline-forest border px-6 py-4 text-xs tracking-[0.16em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              &larr; Previous
            </button>
            <button
              type="button"
              onClick={() => {
                void nextStep();
              }}
              className="bg-forest hover:bg-forest/90 focus-visible:outline-forest px-8 py-4 text-xs tracking-[0.18em] text-white uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Continue to Contact Details &rarr;
            </button>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="space-y-6">
          <FloatingField
            id="brief-name"
            label="Full Name"
            required
            placeholder="Your full name"
            error={errors.name?.message}
            {...register("name")}
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <FloatingField
              id="brief-email"
              type="email"
              label="Email Address"
              required
              placeholder="you@domain.com"
              error={errors.email?.message}
              {...register("email")}
            />
            <FloatingField
              id="brief-phone"
              type="tel"
              label="Phone Number"
              required
              placeholder="+91 98765 43210"
              error={errors.phone?.message}
              {...register("phone")}
            />
          </div>

          {turnstileSiteKey ? (
            <div
              className="cf-turnstile"
              data-sitekey={turnstileSiteKey}
              data-theme="light"
            />
          ) : null}

          {submitError ? (
            <p role="alert" className="text-sm font-medium text-[#8B261D]">
              {submitError}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="border-forest/30 hover:border-forest focus-visible:outline-forest border px-6 py-4 text-xs tracking-[0.16em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              &larr; Previous
            </button>
            <PrimaryButton
              type="submit"
              label={isSubmitting ? "Submitting Brief..." : "Submit Project Brief"}
              disabled={isSubmitting}
            />
          </div>
        </div>
      ) : null}
    </form>
  );
}
