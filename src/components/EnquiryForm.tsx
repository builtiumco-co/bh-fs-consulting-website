import { Link } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { email, phoneDisplay, phoneHref } from "@/data/site";
import { enquirySchema, enquiryServices } from "@/lib/enquiry-schema";

type Status = "idle" | "submitting" | "success" | "error" | "preview";
type FieldErrors = Partial<
  Record<"fullName" | "organization" | "email" | "phone" | "service" | "message", string>
>;

const inputClass =
  "mt-2 min-h-12 w-full rounded-sm border border-input bg-card px-4 py-3 text-base text-foreground transition-colors placeholder:text-muted-foreground/60 hover:border-primary/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/20";

export function EnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("bot-field")) return;

    const parsed = enquirySchema.safeParse({
      fullName: data.get("fullName") ?? "",
      organization: data.get("organization") ?? "",
      email: data.get("email") ?? "",
      phone: data.get("phone") ?? "",
      service: data.get("service") ?? "",
      message: data.get("message") ?? "",
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !nextErrors[field as keyof FieldErrors]) {
          nextErrors[field as keyof FieldErrors] = issue.message;
        }
      }
      setErrors(nextErrors);
      setStatus("idle");
      const firstField = Object.keys(nextErrors)[0];
      if (firstField) document.getElementById(firstField)?.focus();
      return;
    }

    setErrors({});
    const hostname = window.location.hostname;
    const isNetlify =
      hostname.endsWith("netlify.app") ||
      hostname === "bridgh.net" ||
      hostname.endsWith(".bridgh.net");
    if (!isNetlify) {
      setStatus("preview");
      return;
    }

    setStatus("submitting");
    const body = new URLSearchParams();
    data.forEach((value, key) => {
      if (typeof value === "string") body.append(key, value);
    });
    body.set("form-name", "consultation");

    try {
      const response = await fetch("/netlify-form.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      const responseBody = await response.text();
      if (!response.ok || !responseBody.includes("Your form submission has been received.")) {
        throw new Error("Enquiry submission was not accepted");
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function clearError(field: keyof FieldErrors) {
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  return (
    <form
      ref={formRef}
      name="consultation"
      method="POST"
      action="/netlify-form.html"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      noValidate
      onSubmit={handleSubmit}
      className="mt-8"
    >
      <input type="hidden" name="form-name" value="consultation" />
      <p className="hidden">
        <label>
          Do not fill this out if you are human: <input name="bot-field" />
        </label>
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="text-sm font-semibold">
            Full Name{" "}
            <span className="text-accent" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            onChange={() => clearError("fullName")}
            className={inputClass}
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-2 text-sm text-destructive">
              {errors.fullName}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="organization" className="text-sm font-semibold">
            Business / Organization
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            autoComplete="organization"
            maxLength={150}
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={errors.organization ? "organization-error" : undefined}
            onChange={() => clearError("organization")}
            className={inputClass}
            placeholder="Your business name"
          />
          {errors.organization && (
            <p id="organization-error" className="mt-2 text-sm text-destructive">
              {errors.organization}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold">
            Email Address{" "}
            <span className="text-accent" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={255}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={() => clearError("email")}
            className={inputClass}
            placeholder="you@business.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-sm text-destructive">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-semibold">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={30}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            onChange={() => clearError("phone")}
            className={inputClass}
            placeholder="Your phone number"
          />
          {errors.phone && (
            <p id="phone-error" className="mt-2 text-sm text-destructive">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="service" className="text-sm font-semibold">
          Service Required
        </label>
        <select
          id="service"
          name="service"
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "service-error" : undefined}
          onChange={() => clearError("service")}
          className={inputClass}
          defaultValue=""
        >
          <option value="" disabled>
            Select a service
          </option>
          {enquiryServices.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="service-error" className="mt-2 text-sm text-destructive">
            {errors.service}
          </p>
        )}
      </div>

      <div className="mt-6">
        <label htmlFor="message" className="text-sm font-semibold">
          Tell Us About Your Requirements{" "}
          <span className="text-accent" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          minLength={10}
          maxLength={2000}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : "message-hint"}
          onChange={() => clearError("message")}
          className={`${inputClass} resize-y`}
          placeholder="Tell us about your business, facility and the support you need."
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-sm text-destructive">
            {errors.message}
          </p>
        ) : (
          <p id="message-hint" className="mt-2 text-xs text-muted-foreground">
            Up to 2,000 characters.
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-sm border border-accent bg-accent px-7 py-3 text-sm font-semibold whitespace-nowrap text-accent-foreground shadow-sm transition-colors hover:bg-accent/90 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <Send aria-hidden="true" className="size-4" />
          )}
          {status === "submitting" ? "Sending Enquiry…" : "Send Enquiry"}
        </button>
        <p className="max-w-md text-xs leading-5 text-muted-foreground">
          Your details are used only to respond to your enquiry. Please do not include sensitive
          personal information.
        </p>
      </div>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        By submitting this form, you acknowledge our{" "}
        <Link
          to="/privacy-policy"
          className="font-semibold text-primary underline underline-offset-4 hover:text-accent"
        >
          Privacy Policy
        </Link>
        .
      </p>

      <div aria-live="polite" aria-atomic="true" className="mt-6">
        {status === "success" && (
          <div
            role="status"
            className="flex gap-3 border-l-4 border-primary bg-secondary p-5 text-sm leading-6 text-secondary-foreground"
          >
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            <p>
              <strong className="block">Thank you for contacting BH FS Consulting.</strong>Your
              enquiry has been received. We appreciate your interest.
            </p>
          </div>
        )}
        {status === "error" && (
          <div
            role="alert"
            className="flex gap-3 border-l-4 border-destructive bg-muted p-5 text-sm leading-6"
          >
            <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-destructive" />
            <p>
              <strong className="block">Your enquiry could not be sent.</strong>Please try again,
              email{" "}
              <a className="font-semibold underline" href={`mailto:${email}`}>
                {email}
              </a>{" "}
              or call{" "}
              <a className="font-semibold underline" href={phoneHref}>
                {phoneDisplay}
              </a>
              .
            </p>
          </div>
        )}
        {status === "preview" && (
          <div
            role="status"
            className="flex gap-3 border-l-4 border-accent bg-accent-soft/60 p-5 text-sm leading-6"
          >
            <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
            <p>
              <strong className="block">
                Online sending is available on the Netlify-hosted site.
              </strong>
              This review preview does not claim to deliver enquiries. Please email{" "}
              <a className="font-semibold underline" href={`mailto:${email}`}>
                {email}
              </a>{" "}
              or call{" "}
              <a className="font-semibold underline" href={phoneHref}>
                {phoneDisplay}
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
