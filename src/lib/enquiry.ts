import { business, contact } from "@/config/business";
import { enquiryTypes } from "@/config/content";

export const fields = [
  { name: "fullName", label: "Full Name", autoComplete: "name", limit: 100 },
  { name: "company", label: "Company Name", autoComplete: "organization", limit: 120 },
  { name: "email", label: "Business Email", autoComplete: "email", limit: 254 },
  { name: "country", label: "Country", autoComplete: "country-name", limit: 100 },
  { name: "type", label: "Enquiry Type", autoComplete: "off", limit: 60 },
  { name: "message", label: "Message", autoComplete: "off", limit: 1500 },
] as const;

export type FieldName = typeof fields[number]["name"];
export type Errors = Partial<Record<FieldName, string>>;

export function prepareEnquiry(data: FormData) {
  const values = {} as Record<FieldName, string>;
  const errors: Errors = {};
  for (const { name, label, limit } of fields) {
    const value = String(data.get(name) || "").trim();
    values[name] = value;
    if (!value) errors[name] = name === "type" ? "Choose an enquiry type." : "Enter your " + label.toLowerCase() + ".";
    else if (value.length > limit) errors[name] = "Use up to " + limit + " characters.";
    else if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errors[name] = "Enter a valid business email address.";
    else if (name === "type" && !enquiryTypes.includes(value)) errors[name] = "Choose one of the listed enquiry types.";
  }
  if (Object.keys(errors).length) return { errors };

  const subject = "SURELO | " + values.type;
  const body = [
    "Hello SURELO,", "", values.message, "",
    values.fullName, values.company, values.country, values.email,
  ].join("\r\n");
  const href = business.emailLink + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  const text = ["To: " + contact.email, "Subject: " + subject, "", body].join("\n");
  return { errors, draft: { href, text } };
}
