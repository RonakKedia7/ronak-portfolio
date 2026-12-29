export const contactFields = ["name", "email", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactState = {
  status: "idle" | "invalid" | "failed" | "sent";
  values: ContactValues;
  errors: ContactErrors;
};

export const contactLimits: Record<ContactField, number> = { name: 100, email: 200, message: 5000 };

export const emptyContact: ContactState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
  errors: {},
};

export function readContact(form: FormData): ContactValues {
  const read = (field: ContactField) => {
    const value = form.get(field);
    return typeof value === "string" ? value.trim() : "";
  };
  return { name: read("name"), email: read("email"), message: read("message") };
}

/** Used in the browser for quick feedback and again on the server. */
export function checkContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!values.email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a full email address, like name@example.com.";
  if (!values.message) errors.message = "Write a message.";
  for (const field of contactFields) {
    if (values[field].length > contactLimits[field]) errors[field] = `Keep this under ${contactLimits[field]} characters.`;
  }
  return errors;
}
