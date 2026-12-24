"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Mail, Send } from "lucide-react";
import { automationIndustries, automationServicePages, automationServices } from "@/data/automation";

interface Props {
  companyName: string;
  whatsappDigits: string;
  email: string;
  whatsappIconPath: string;
}

interface FormValues {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  industry: string;
  currentSoftware: string;
  process: string;
  budget: string;
  requirements: string;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  fullName: "",
  company: "",
  phone: "",
  email: "",
  industry: "",
  currentSoftware: "",
  process: "",
  budget: "",
  requirements: "",
};

const budgetOptions = ["Below ₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "₹1,00,000–₹3,00,000", "Above ₹3,00,000", "Not decided yet"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const fieldClass =
  "mt-2 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-ink shadow-sm transition placeholder:text-slate-400 focus:border-electric focus:outline-none focus:ring-4 focus:ring-electric/15";

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (values.fullName.trim().length < 2) errors.fullName = "Please enter your full name.";
  else if (values.fullName.trim().length > 80) errors.fullName = "Name should be under 80 characters.";
  if (values.company.trim().length > 100) errors.company = "Company name should be under 100 characters.";
  if (values.phone.replace(/[^\d]/g, "").length < 10 || values.phone.replace(/[^\d]/g, "").length > 15) {
    errors.phone = "Please enter a phone number with 10–15 digits.";
  }
  if (!emailPattern.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.industry) errors.industry = "Please choose an industry.";
  if (values.currentSoftware.trim().length > 300) errors.currentSoftware = "Please keep this under 300 characters.";
  if (values.process.trim().length < 20) errors.process = "Please describe the process in at least 20 characters.";
  else if (values.process.trim().length > 1500) errors.process = "Please keep the process description under 1,500 characters.";
  if (!values.budget) errors.budget = "Please choose a budget range.";
  if (values.requirements.trim().length > 1000) errors.requirements = "Please keep additional requirements under 1,000 characters.";
  return errors;
}

function buildMessage(values: FormValues, companyName: string) {
  return [
    `Hello ${companyName},`,
    "",
    "I would like to discuss an AI and automation consultation.",
    "",
    "*AUTOMATION CONSULTATION*",
    `Name: ${values.fullName.trim()}`,
    values.company.trim() ? `Company: ${values.company.trim()}` : null,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Industry: ${values.industry}`,
    `Current software / applications: ${values.currentSoftware.trim() || "Not specified"}`,
    `Estimated budget: ${values.budget}`,
    "",
    "*Process to automate*",
    values.process.trim(),
    values.requirements.trim() ? `\n*Additional requirements*\n${values.requirements.trim()}` : null,
    "",
    "Please let me know the next steps.",
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export function AutomationConsultationForm({ companyName, whatsappDigits, email, whatsappIconPath }: Props) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [isReady, setIsReady] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preset = new URLSearchParams(window.location.search).get("service");
    const serviceNames = [...automationServices.map((service) => service.title), ...automationServicePages.map((service) => service.title)];
    if (preset && serviceNames.includes(preset)) {
      setValues((current) => ({
        ...current,
        process: current.process || `I am interested in ${preset}. Please help me explore the right automation approach.`,
      }));
    }
    setIsReady(true);
  }, []);

  const update = (key: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
    if (message) setMessage("");
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0] as keyof FormValues | undefined;
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setMessage(buildMessage(values, companyName));
    requestAnimationFrame(() => previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const error = (key: keyof FormValues) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 text-sm font-medium text-red-600">
        {errors[key]}
      </p>
    ) : null;

  const inputProps = (key: keyof FormValues) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    className: `${fieldClass}${errors[key] ? " border-red-400" : ""}`,
  });

  const whatsappHref = message && whatsappDigits ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}` : "";
  const emailHref = message && email ? `mailto:${email}?subject=${encodeURIComponent("AI and automation consultation")}&body=${encodeURIComponent(message)}` : "";

  return (
    <div>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2" aria-label="AI and automation consultation form">
        <div>
          <label htmlFor="automation-full-name" className="text-sm font-semibold text-ink">Full name <span className="text-red-600" aria-hidden="true">*</span></label>
          <input
            id="automation-full-name"
            name="fullName"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            placeholder="Your full name"
            {...inputProps("fullName")}
          />
          {error("fullName")}
        </div>
        <div>
          <label htmlFor="automation-company" className="text-sm font-semibold text-ink">Company name <span className="font-normal text-slate-500">(optional)</span></label>
          <input
            id="automation-company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            placeholder="Your business or organization"
            {...inputProps("company")}
          />
          {error("company")}
        </div>
        <div>
          <label htmlFor="automation-phone" className="text-sm font-semibold text-ink">Phone number <span className="text-red-600" aria-hidden="true">*</span></label>
          <input
            id="automation-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="+91 98765 43210"
            {...inputProps("phone")}
          />
          {error("phone")}
        </div>
        <div>
          <label htmlFor="automation-email" className="text-sm font-semibold text-ink">Email address <span className="text-red-600" aria-hidden="true">*</span></label>
          <input
            id="automation-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="you@company.com"
            {...inputProps("email")}
          />
          {error("email")}
        </div>
        <div>
          <label htmlFor="automation-industry" className="text-sm font-semibold text-ink">Industry <span className="text-red-600" aria-hidden="true">*</span></label>
          <select
            id="automation-industry"
            name="industry"
            required
            value={values.industry}
            onChange={(event) => update("industry", event.target.value)}
            {...inputProps("industry")}
          >
            <option value="">Select your industry</option>
            {automationIndustries.map((industry) => <option key={industry.title} value={industry.title}>{industry.title}</option>)}
            <option value="Other">Other</option>
          </select>
          {error("industry")}
        </div>
        <div>
          <label htmlFor="automation-budget" className="text-sm font-semibold text-ink">Estimated budget <span className="text-red-600" aria-hidden="true">*</span></label>
          <select
            id="automation-budget"
            name="budget"
            required
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
            {...inputProps("budget")}
          >
            <option value="">Choose a range</option>
            {budgetOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
          {error("budget")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="automation-current-software" className="text-sm font-semibold text-ink">
            Current software or applications <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id="automation-current-software"
            name="currentSoftware"
            value={values.currentSoftware}
            onChange={(event) => update("currentSoftware", event.target.value)}
            placeholder="For example: ERPNext, Excel, email or a CRM"
            {...inputProps("currentSoftware")}
          />
          {error("currentSoftware")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="automation-process" className="text-sm font-semibold text-ink">Process to automate <span className="text-red-600" aria-hidden="true">*</span></label>
          <textarea
            id="automation-process"
            name="process"
            rows={5}
            required
            maxLength={1500}
            value={values.process}
            onChange={(event) => update("process", event.target.value)}
            placeholder="Describe the current steps, who is involved, and what you would like to improve."
            {...inputProps("process")}
          />
          <div className="mt-1 flex justify-between gap-4">
            {error("process") ?? <span />}
            <span className="shrink-0 text-xs text-slate-500">{values.process.length}/1500</span>
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="automation-requirements" className="text-sm font-semibold text-ink">
            Additional requirements <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <textarea
            id="automation-requirements"
            name="requirements"
            rows={3}
            maxLength={1000}
            value={values.requirements}
            onChange={(event) => update("requirements", event.target.value)}
            placeholder="Mention integrations, approvals, timelines or constraints that matter."
            {...inputProps("requirements")}
          />
          <div className="mt-1 flex justify-between gap-4">
            {error("requirements") ?? <span />}
            <span className="shrink-0 text-xs text-slate-500">{values.requirements.length}/1000</span>
          </div>
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={!isReady}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric px-6 py-4 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgb(37_99_235/0.7)] transition hover:bg-electric-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Prepare Consultation Request
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Your details stay in this browser until you choose WhatsApp or email. This website does not store or automatically send the enquiry.
          </p>
          <noscript>
            <p className="mt-3 text-sm text-amber-800">Enable JavaScript to prepare this enquiry, or contact us through the Contact page.</p>
          </noscript>
        </div>
      </form>

      {message && (
        <div ref={previewRef} className="mt-9 scroll-mt-28 rounded-2xl border border-electric/25 bg-surface p-5 sm:p-7" aria-live="polite">
          <h3 className="text-lg font-bold text-ink">Your consultation request is ready</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Review the prepared message, then choose a channel. WhatsApp and email will ask you to confirm sending in their app.
          </p>
          <pre className="mt-5 max-h-80 overflow-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 font-sans text-sm leading-relaxed text-slate-700">
            {message}
          </pre>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-[#063b1c] transition hover:bg-[#1ebe5a]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d={whatsappIconPath} /></svg>
                Continue in WhatsApp
              </a>
            )}
            {emailHref && (
              <a href={emailHref} className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-700">
                <Mail className="h-5 w-5" aria-hidden="true" />
                Continue in email
              </a>
            )}
            {!whatsappHref && !emailHref && (
              <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
                Online enquiry channels are not configured. Please contact us through the details on the Contact page.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
