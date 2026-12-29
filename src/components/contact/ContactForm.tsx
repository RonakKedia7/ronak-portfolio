"use client";

import { useActionState, useState, type FormEvent } from "react";
import { sendMessage } from "@/actions/sendMessage";
import { site } from "@/content/site";
import { checkContact, contactFields, contactLimits, emptyContact, readContact, type ContactErrors, type ContactField } from "@/lib/contact";

const labels: Record<ContactField, string> = { name: "Name", email: "Email", message: "Message" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, emptyContact);
  const [found, setFound] = useState<ContactErrors | null>(null);
  const errors = found ?? state.errors;

  function check(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const mistakes = checkContact(readContact(new FormData(form)));
    setFound(mistakes);
    const first = contactFields.find((field) => mistakes[field]);
    if (!first) return;
    event.preventDefault();
    form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  if (state.status === "sent") {
    return (
      <p role="status" className="form-sent">
        Thanks, your message is on its way. I’ll reply by email.
      </p>
    );
  }

  return (
    <form action={action} onSubmit={check} noValidate className="form">
      {contactFields.map((field) => {
        const shared = {
          id: field,
          name: field,
          defaultValue: state.values[field],
          maxLength: contactLimits[field],
          required: true,
          "aria-invalid": errors[field] ? true : undefined,
          "aria-describedby": errors[field] ? `${field}-error` : undefined,
        };
        return (
          <div key={field}>
            <label htmlFor={field}>{labels[field]}</label>
            {field === "message" ? (
              <textarea {...shared} rows={5} />
            ) : (
              <input {...shared} type={field === "email" ? "email" : "text"} autoComplete={field} />
            )}
            {errors[field] && (
              <p id={`${field}-error`} className="form-error">
                {errors[field]}
              </p>
            )}
          </div>
        );
      })}
      <div className="form-trap" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={pending} className="button justify-self-start">
        {pending ? "Sending…" : "Send message"}
      </button>
      <div role="status">
        {state.status === "failed" && !pending && (
          <p className="form-error">
            Your message didn’t send, but it’s still here. You can try again, or email{" "}
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
