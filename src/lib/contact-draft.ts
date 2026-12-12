export interface ContactDraft {
  name: string;
  email: string;
  message: string;
}

export type ContactDraftValidation =
  | { success: true; data: ContactDraft }
  | { success: false; message: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const validateContactDraft = (value: unknown): ContactDraftValidation => {
  if (!isRecord(value)) {
    return { success: false, message: "Check the contact form and try again." };
  }

  const name = typeof value.name === "string" ? value.name.trim() : "";
  const email = typeof value.email === "string" ? value.email.trim() : "";
  const message = typeof value.message === "string" ? value.message.trim() : "";

  if (!name) return { success: false, message: "Enter your name." };
  if (name.length > 80) return { success: false, message: "Name must be 80 characters or fewer." };
  if (!emailPattern.test(email)) return { success: false, message: "Enter a valid email address." };
  if (email.length > 254) return { success: false, message: "Email must be 254 characters or fewer." };
  if (message.length < 10) return { success: false, message: "Message must be at least 10 characters." };
  if (message.length > 2000) return { success: false, message: "Message must be 2000 characters or fewer." };

  return { success: true, data: { name, email, message } };
};

export const buildContactMailto = (recipient: string, draft: ContactDraft): string => {
  const result = validateContactDraft(draft);
  if (!result.success) throw new Error(result.message);

  const parsedRecipient = recipient.trim();
  if (parsedRecipient.length > 254 || !emailPattern.test(parsedRecipient)) {
    throw new Error("The contact recipient email address is invalid.");
  }

  const subject = encodeURIComponent(`Portfolio contact from ${result.data.name}`);
  const body = encodeURIComponent(`Name: ${result.data.name}\nEmail: ${result.data.email}\n\n${result.data.message}`);

  return `mailto:${parsedRecipient}?subject=${subject}&body=${body}`;
};
