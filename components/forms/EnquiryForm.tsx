"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Check, Copy, FileText, Info, Mail, Pencil } from "lucide-react";

export const budgetOptions = [
  "Below ₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "Above ₹1,00,000",
  "Not decided yet",
] as const;

interface Props {
  companyName: string;
  serviceOptions: string[];
  solutionOptions: string[];
  whatsappDigits: string;
  email: string;
  whatsappIconPath: string;
}

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const empty: FormState = { fullName: "", company: "", email: "", phone: "", service: "", budget: "", description: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: FormState): Errors {
  const e: Errors = {};
  if (v.fullName.trim().length < 2) e.fullName = "Please enter your full name.";
  else if (v.fullName.trim().length > 80) e.fullName = "Name should be under 80 characters.";
  if (v.company.trim().length > 100) e.company = "Company name should be under 100 characters.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  const digits = v.phone.replace(/[^\d]/g, "");
  if (digits.length < 10 || digits.length > 15 || /[^\d\s+()-]/.test(v.phone)) e.phone = "Please enter a valid phone number with 10–15 digits.";
  if (!v.service) e.service = "Please select the service you need.";
  if (!v.budget) e.budget = "Please select an estimated budget.";
  if (v.description.trim().length < 20) e.description = "Please describe your project in at least 20 characters.";
  else if (v.description.trim().length > 1500) e.description = "Please keep the description under 1,500 characters.";
  return e;
}

function buildMessage(v: FormState, companyName: string, isDemo: boolean) {
  const lines = [
    `Hello ${companyName},`,
    "",
    isDemo ? "I would like to request a demo / walkthrough. Here are my details:" : "I would like to discuss a project. Here are my details:",
    "",
    "*PROJECT ENQUIRY*",
    `Name: ${v.fullName.trim()}`,
    v.company.trim() ? `Company: ${v.company.trim()}` : null,
    `Email: ${v.email.trim()}`,
    `Phone: ${v.phone.trim()}`,
    `Required service: ${v.service}`,
    `Estimated budget: ${v.budget}`,
    "",
    "*Project description*",
    v.description.trim(),
    "",
    "Looking forward to hearing from you.",
    v.fullName.trim(),
  ];
  return lines.filter((l) => l !== null).join("\n");
}

const field =
  "mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-[0.95rem] text-ink shadow-sm transition placeholder:text-slate-400 focus:border-electric focus:outline-none focus:ring-4 focus:ring-electric/15";

export function EnquiryForm({ companyName, serviceOptions, solutionOptions, whatsappDigits, email, whatsappIconPath }: Props) {
  const [values, setValues] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [isDemo, setIsDemo] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Pre-fill from links such as /contact/?solution=CRM%20Software&type=demo (read once, never stored).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preset = params.get("solution") || params.get("service");
    const demo = params.get("type") === "demo";
    setIsDemo(demo);
    if (preset && [...serviceOptions, ...solutionOptions].includes(preset)) {
      setValues((v) => ({ ...v, service: preset }));
    }
  }, [serviceOptions, solutionOptions]);

  const hasChannel = Boolean(whatsappDigits || email);
  const subject = useMemo(
    () => `${isDemo ? "Demo request" : "Project enquiry"}: ${values.service || "General"} — ${values.fullName.trim() || "New enquiry"}`,
    [isDemo, values.service, values.fullName],
  );

  const update = (key: keyof FormState) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    if (message) setMessage(null);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const preparedMessage = buildMessage(values, companyName, isDemo);
    setMessage(preparedMessage);
    setCopied(false);
    if (whatsappDigits) {
      window.location.assign(`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(preparedMessage)}`);
      return;
    }
    requestAnimationFrame(() => previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const copy = async () => {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = message && whatsappDigits ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}` : "";
  const mailHref = message && email ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}` : "";

  const err = (k: keyof FormState) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm font-medium text-red-600">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof FormState) => ({
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
    className: `${field} ${errors[k] ? "border-red-400" : "border-slate-200"}`,
  });

  return (
    <div>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2" aria-label="Project enquiry form">
        {isDemo && (
          <p className="flex items-center gap-2 rounded-xl bg-electric/10 px-4 py-3 text-sm font-medium text-electric sm:col-span-2">
            <Info className="h-4 w-4 shrink-0" aria-hidden="true" /> You are requesting a demo or walkthrough.
          </p>
        )}
        <div>
          <label htmlFor="fullName" className="text-sm font-semibold text-ink">
            Full name <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input id="fullName" name="fullName" type="text" autoComplete="name" required value={values.fullName} onChange={update("fullName")} placeholder="Your full name" {...aria("fullName")} />
          {err("fullName")}
        </div>
        <div>
          <label htmlFor="company" className="text-sm font-semibold text-ink">
            Company name <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input id="company" name="company" type="text" autoComplete="organization" value={values.company} onChange={update("company")} placeholder="Your business or organization" {...aria("company")} />
          {err("company")}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-ink">
            Email address <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required value={values.email} onChange={update("email")} placeholder="you@company.com" {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-semibold text-ink">
            Phone number <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required value={values.phone} onChange={update("phone")} placeholder="+91 98765 43210" {...aria("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="service" className="text-sm font-semibold text-ink">
            Required service <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select id="service" name="service" required value={values.service} onChange={update("service")} {...aria("service")}>
            <option value="">Select a service</option>
            <optgroup label="Services">
              {serviceOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </optgroup>
            <optgroup label="Business Solutions">
              {solutionOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </optgroup>
            <option value="Other / Not sure yet">Other / Not sure yet</option>
          </select>
          {err("service")}
        </div>
        <div>
          <label htmlFor="budget" className="text-sm font-semibold text-ink">
            Estimated budget <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select id="budget" name="budget" required value={values.budget} onChange={update("budget")} {...aria("budget")}>
            <option value="">Select a budget range</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          {err("budget")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="description" className="text-sm font-semibold text-ink">
            Project description <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows={6}
            required
            value={values.description}
            onChange={update("description")}
            placeholder="Tell us about your business, the problem you want to solve, key features and any timeline."
            {...aria("description")}
          />
          <div className="mt-1 flex justify-between gap-4">
            {err("description") ?? <span />}
            <span className="shrink-0 text-xs text-slate-500">{values.description.trim().length}/1500</span>
          </div>
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric px-6 py-4 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgb(37_99_235/0.7)] transition hover:bg-electric-600 sm:w-auto"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            {whatsappDigits ? "Continue to WhatsApp" : "Prepare My Enquiry"}
          </button>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Your details are not stored on this website. They are only used to prepare a message that you choose to send to us.
          </p>
        </div>
      </form>

      {message && (
        <div ref={previewRef} className="mt-10 scroll-mt-28 rounded-2xl border border-electric/25 bg-surface p-5 sm:p-7" aria-live="polite">
          <h3 className="text-lg font-bold text-ink">Your enquiry is ready to send</h3>
          <p className="mt-2 flex gap-2 text-sm leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
            <span>
              <strong>Your enquiry has not been sent yet.</strong> Choose WhatsApp or email below. Your app will open with this message pre-filled,
              and you must press <em>Send</em> there to complete the enquiry.
            </span>
          </p>
          <pre className="mt-5 max-h-72 overflow-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 font-sans text-sm leading-relaxed text-slate-700">
            {message}
          </pre>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-[#063b1c] transition hover:bg-[#1ebe5a]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d={whatsappIconPath} />
                </svg>
                Send Enquiry via WhatsApp
              </a>
            )}
            {mailHref && (
              <a href={mailHref} className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-700">
                <Mail className="h-5 w-5" aria-hidden="true" />
                Send Enquiry via Email
              </a>
            )}
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-ink transition hover:border-electric hover:text-electric"
            >
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? "Copied" : "Copy Message"}
            </button>
            <button
              type="button"
              onClick={() => {
                setMessage(null);
                formRef.current?.querySelector<HTMLElement>("[name=fullName]")?.focus();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-slate-600 hover:text-electric"
            >
              <Pencil className="h-4 w-4" aria-hidden="true" /> Edit Details
            </button>
          </div>
          {!hasChannel && (
            <p className="mt-4 text-sm text-amber-800">
              Online enquiry channels are being set up. Please copy your message and keep it ready; our contact details will be published here
              shortly.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
