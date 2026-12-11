import { useState } from "react";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";
import { profile } from "../../data/profile";

const endpoint = "https://api.web3forms.com/submit";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { name: "", email: "", subject: "", message: "", botcheck: "" },
  });

  async function onSubmit(values) {
    if (values.botcheck) {
      setStatus("error");
      setFeedback("The message was not sent.");
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("error");
      setFeedback(
        "This form is not connected to an email service yet. Add VITE_WEB3FORMS_ACCESS_KEY to a .env file and restart the dev server. Nothing was sent.",
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          from_name: `${profile.name} portfolio`,
        }),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setFeedback("Your message was sent. Thank you for writing.");
        reset();
        return;
      }

      setStatus("error");
      setFeedback(
        result.message ||
          "The contact service did not accept the message. It was not marked as sent.",
      );
    } catch {
      setStatus("error");
      setFeedback(
        "The message could not be sent because the contact service was unreachable.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Field label="Name" error={errors.name?.message} id="name">
        <input
          id="name"
          type="text"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass(errors.name)}
          {...register("name", { required: "Enter your name." })}
        />
      </Field>
      <Field label="Email" error={errors.email?.message} id="email">
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClass(errors.email)}
          {...register("email", {
            required: "Enter your email address.",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address.",
            },
          })}
        />
      </Field>
      <Field label="Subject" error={errors.subject?.message} id="subject">
        <input
          id="subject"
          type="text"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          className={inputClass(errors.subject)}
          {...register("subject", { required: "Enter a subject." })}
        />
      </Field>
      <Field label="Message" error={errors.message?.message} id="message">
        <textarea
          id="message"
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClass(errors.message)}
          {...register("message", {
            required: "Enter a message.",
            minLength: { value: 10, message: "Use at least 10 characters." },
          })}
        />
      </Field>

      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="botcheck">Leave this field empty</label>
        <input id="botcheck" type="text" tabIndex={-1} autoComplete="off" {...register("botcheck")} />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            Sending
          </>
        ) : (
          "Send message"
        )}
      </button>

      {feedback ? (
        <p
          role="status"
          className={`text-sm leading-relaxed ${
            status === "success" ? "text-accent-dark" : "text-ink"
          }`}
        >
          {feedback}
        </p>
      ) : null}
    </form>
  );
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-ink">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(error) {
  return `w-full rounded-lg border bg-card px-3 py-3 text-sm text-ink outline-none ${
    error ? "border-accent" : "border-line"
  }`;
}
