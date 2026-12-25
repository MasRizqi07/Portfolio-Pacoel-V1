import { useState } from "react";
import { AlertCircle, Check, Copy, ExternalLink, MapPin, Send } from "lucide-react";
import type { SiteSettings } from "@/features/portfolio-content/content-types";
import { buildContactMailto, validateContactDraft } from "@/lib/contact-draft";
import { getSocialIcon, isExternalHttpLink } from "@/lib/social-links";

interface ContactSectionProps {
  settings: SiteSettings;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getFieldErrors = (form: { name: string; email: string; message: string }): FieldErrors => {
  const errors: FieldErrors = {};
  const name = form.name.trim();
  const email = form.email.trim();
  const message = form.message.trim();

  if (!name) errors.name = "Enter your name.";
  else if (name.length > 80) errors.name = "Name must be 80 characters or fewer.";

  if (!emailPattern.test(email)) errors.email = "Enter a valid email address.";
  else if (email.length > 254) errors.email = "Email must be 254 characters or fewer.";

  if (message.length < 10) errors.message = "Message must be at least 10 characters.";
  else if (message.length > 2000) errors.message = "Message must be 2000 characters or fewer.";

  return errors;
};

const ContactSection = ({ settings }: ContactSectionProps) => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<{ kind: "idle" | "error" | "success"; text: string }>({
    kind: "idle",
    text: "",
  });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(settings.contactEmail);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
        return;
      }
      setFeedback({
        kind: "error",
        text: `Clipboard access is unavailable. Email directly at ${settings.contactEmail}.`,
      });
    } catch {
      setFeedback({
        kind: "error",
        text: `Could not copy automatically. Email directly at ${settings.contactEmail}.`,
      });
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const errors = getFieldErrors(form);
    setFieldErrors(errors);

    const result = validateContactDraft(form);
    if (!result.success) {
      setFeedback({ kind: "error", text: result.message });
      return;
    }

    setFieldErrors({});
    setFeedback({
      kind: "success",
      text: "Your email app should open with a prefilled draft. Review and send it there; this site cannot confirm delivery.",
    });
    window.location.href = buildContactMailto(settings.contactEmail, result.data);
  };

  const updateField = (key: "name" | "email" | "message", value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((current) => ({ ...current, [key]: undefined }));
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-band">
      <div className="monograph-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="section-index">07 / CONTACT</p>
              <h2 id="contact-heading" className="display-section mt-3 text-foreground">
                {settings.contactHeading}
              </h2>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-secondary-foreground">
                {settings.contactDescription}
              </p>

              <div className="mt-8 space-y-4 border-t border-border pt-6">
                <div className="flex items-center gap-2 text-sm text-secondary-foreground">
                  <MapPin size={16} aria-hidden="true" className="shrink-0 text-accent" />
                  <span>{settings.location} (WIB / UTC+7)</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="inline-flex min-h-[44px] items-center font-mono text-sm font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:text-accent hover:decoration-accent"
                  >
                    {settings.contactEmail}
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 text-xs font-semibold text-foreground transition-colors hover:border-foreground hover:bg-subtle"
                  >
                    {copied ? (
                      <>
                        <Check size={14} aria-hidden="true" className="text-status-live" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <p className="font-mono text-xs text-muted-foreground">VERIFIED CHANNELS</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {settings.socialLinks.map((social) => {
                  const Icon = getSocialIcon(social.label);
                  const isExternal = isExternalHttpLink(social.href);
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={social.label}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border bg-surface px-3.5 text-xs font-medium text-foreground transition-colors hover:border-foreground hover:bg-subtle"
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span>{social.label}</span>
                      {isExternal && <ExternalLink size={12} aria-hidden="true" className="text-muted-foreground" />}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-lg border border-border-strong bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <h3 className="text-lg font-semibold text-foreground">Compose an email draft</h3>
              <p className="mt-1 text-sm text-secondary-foreground">
                Submitting opens a prefilled draft in your email app. Nothing is stored on a server.
              </p>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-foreground">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={80}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Your name"
                  className={`mt-2 min-h-[46px] w-full rounded-md border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent ${
                    fieldErrors.name ? "border-status-danger" : "border-border-strong"
                  }`}
                />
                {fieldErrors.name && (
                  <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-status-danger">
                    <AlertCircle size={13} aria-hidden="true" className="shrink-0" />
                    <span>{fieldErrors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-foreground">
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="you@domain.com"
                  className={`mt-2 min-h-[46px] w-full rounded-md border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent ${
                    fieldErrors.email ? "border-status-danger" : "border-border-strong"
                  }`}
                />
                {fieldErrors.email && (
                  <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-status-danger">
                    <AlertCircle size={13} aria-hidden="true" className="shrink-0" />
                    <span>{fieldErrors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="contact-message" className="block text-sm font-medium text-foreground">
                  Project scope or message
                </label>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {form.message.length} / 2000
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                minLength={10}
                maxLength={2000}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                value={form.message}
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="Share project scope, engineering role details, or a technical question..."
                className={`mt-2 w-full resize-y rounded-md border bg-background px-3.5 py-3 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-accent ${
                  fieldErrors.message ? "border-status-danger" : "border-border-strong"
                }`}
              />
              {fieldErrors.message && (
                <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-status-danger">
                  <AlertCircle size={13} aria-hidden="true" className="shrink-0" />
                  <span>{fieldErrors.message}</span>
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div aria-live="polite" className="min-h-[24px] text-sm">
                {feedback.kind === "error" && (
                  <p className="flex items-start gap-2 font-medium text-status-danger">
                    <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
                    <span>{feedback.text}</span>
                  </p>
                )}
                {feedback.kind === "success" && (
                  <p className="flex items-start gap-2 font-medium text-status-live">
                    <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
                    <span>{feedback.text}</span>
                  </p>
                )}
              </div>

              <button type="submit" className="btn-primary shrink-0">
                <Send size={15} aria-hidden="true" />
                <span>Open email draft</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
