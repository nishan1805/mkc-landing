"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ClipboardEvent, type FocusEvent, type FormEvent } from "react";
import { classes, courseOptions, formAnchor } from "../lib/content";
import { mobileLength, mobilePattern } from "../lib/lead";
import LeadSelect from "./lead-select";
import { recordLead } from "./tracking";

const fieldMessages = {
  name: "Enter the parent or guardian’s name.",
  mobile: "Enter a 10-digit mobile number.",
  currentClass: "Select the child's current class.",
  course: "Select a course.",
  consent: "Please agree to be contacted by MKC.",
};

type Field = keyof typeof fieldMessages;
type FieldControl = HTMLInputElement;
const fields = Object.keys(fieldMessages) as Field[];

function isInvalid(control: FieldControl) {
  return (control.type === "hidden" && !control.value) || !control.validity.valid || (control.name === "name" && !control.value.trim());
}

export default function LeadForm() {
  const router = useRouter();
  const requestedCourse = useSearchParams().get("course");
  const initialCourse = courseOptions.find((option) => option === requestedCourse) ?? "";
  const inFlight = useRef(false);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [sendError, setSendError] = useState("");

  useEffect(() => {
    if (initialCourse) document.getElementById(formAnchor.slice(1))?.scrollIntoView();
  }, [initialCourse]);

  const validateClass = useCallback((invalid: boolean) => {
    setErrors((previous) => ({ ...previous, currentClass: invalid }));
  }, []);

  const validateCourse = useCallback((invalid: boolean) => {
    setErrors((previous) => ({ ...previous, course: invalid }));
  }, []);

  function clearFieldError(field: Field, control: FieldControl) {
    if (errors[field] && !isInvalid(control)) {
      setErrors((previous) => ({ ...previous, [field]: false }));
    }
  }

  function fieldProps(field: Field) {
    return {
      name: field,
      required: true,
      "aria-invalid": errors[field] || undefined,
      "aria-describedby": errors[field] ? `lead-${field}-error` : undefined,
      onBlur: (event: FocusEvent<FieldControl>) => {
        if (event.relatedTarget?.matches(".submit")) return;
        const invalid = isInvalid(event.currentTarget);
        setErrors((previous) => ({ ...previous, [field]: invalid }));
      },
      onChange: (event: FormEvent<FieldControl>) => {
        clearFieldError(field, event.currentTarget);
      },
    };
  }

  function fieldError(field: Field) {
    return errors[field] && (
      <span className="form-error" id={`lead-${field}-error`} role="alert">{fieldMessages[field]}</span>
    );
  }

  function pasteMobile(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const input = event.currentTarget;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    const digits = event.clipboardData.getData("text").replace(/[^0-9]/g, "");
    const available = mobileLength - (input.value.length - (end - start));
    const insertion = digits.slice(0, Math.max(0, available));
    if (!insertion) return;

    input.setRangeText(insertion, start, end, "end");
    clearFieldError("mobile", input);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    setSendError("");
    const form = event.currentTarget;
    const invalidFields = fields.filter((field) => isInvalid(form.elements.namedItem(field) as FieldControl));
    setErrors(Object.fromEntries(invalidFields.map((field) => [field, true])));
    if (invalidFields.length) {
      const firstInvalid = form.elements.namedItem(invalidFields[0]) as FieldControl;
      if (firstInvalid.type === "hidden") document.getElementById(`lead-${firstInvalid.name}`)?.focus();
      else firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    const lead = {
      name: String(data.get("name") ?? "").trim(),
      mobile: data.get("mobile"),
      currentClass: data.get("currentClass"),
      course: data.get("course"),
      consent: data.has("consent"),
    };
    inFlight.current = true;
    setSending(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error || "We couldn’t send your enquiry. Please try again.");
      }
    } catch (problem) {
      setSendError(problem instanceof Error && problem.name === "Error" ? problem.message : "We couldn’t send your enquiry. Please try again.");
      setSending(false);
      inFlight.current = false;
      return;
    }

    recordLead();
    router.push("/thank-you");
  }

  return (
    <div className="lead-card">
      <div className="lead-header">
        <h2 id="callback-title">Request a Callback!</h2>
        <p>Our team would love to hear from you.</p>
      </div>
      <form noValidate onSubmit={submit} aria-labelledby="callback-title">
        <div className="form-pair">
          <label>
            <span>Parent / guardian name <span className="req" aria-hidden="true">*</span></span>
            <input {...fieldProps("name")} autoComplete="name" placeholder="Parent's full name" maxLength={150} />
            {fieldError("name")}
          </label>
          <label>
            <span>Mobile number <span className="req" aria-hidden="true">*</span></span>
            <input
              {...fieldProps("mobile")}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit number"
              maxLength={mobileLength}
              pattern={mobilePattern}
              title="Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9."
              onInput={(event) => {
                const input = event.currentTarget;
                const digits = input.value.replace(/[^0-9]/g, "").slice(0, mobileLength);
                if (input.value !== digits) input.value = digits;
                clearFieldError("mobile", input);
              }}
              onPaste={pasteMobile}
            />
            {fieldError("mobile")}
          </label>
        </div>
        <LeadSelect
          name="currentClass"
          label="Child's current class"
          placeholder="Select class, e.g. Class 8"
          options={classes}
          invalid={errors.currentClass}
          error={fieldError("currentClass")}
          onValidate={validateClass}
        />
        <LeadSelect
          key={initialCourse}
          name="course"
          label="Interested course"
          placeholder="Choose course"
          options={courseOptions}
          initialValue={initialCourse}
          invalid={errors.course}
          error={fieldError("course")}
          onValidate={validateCourse}
        />
        <div>
          <label className="consent"><input {...fieldProps("consent")} type="checkbox" />I agree to be contacted by MKC as a parent or guardian.</label>
          {fieldError("consent")}
        </div>
        {sendError && <p className="form-error" role="alert">{sendError}</p>}
        <button type="submit" className="button submit" disabled={sending}>{sending ? "Sending…" : "Get Details on WhatsApp"}</button>
      </form>
    </div>
  );
}
