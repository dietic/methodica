"use client";

import { useState, type FormEvent } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { sendContactForm } from "../actions/contact";

const INTEREST_OPTIONS = [
  { value: "procesos", label: "Optimizar procesos y operación" },
  { value: "administrativa", label: "Delegar la gestión administrativa" },
  { value: "contable", label: "Soporte contable y tributario" },
  { value: "conversar", label: "Quiero conversar primero" },
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    // React clears e.currentTarget once the handler awaits.
    const form = e.currentTarget;
    const data = new FormData(form);

    let result: Awaited<ReturnType<typeof sendContactForm>>;
    try {
      result = await sendContactForm(data);
    } catch (err) {
      console.error("Contact form request failed:", err);
      setStatus("error");
      setErrorMsg("No se pudo enviar el mensaje.");
      return;
    }

    if (result.success) {
      setStatus("sent");
      if (!result.ignored) {
        sendGAEvent("event", "generate_lead", {
          method: "contact_form",
          interest: String(data.get("interest") ?? ""),
        });
      }
      form.reset();
    } else {
      setStatus("error");
      setErrorMsg(result.error ?? "Ocurrió un error inesperado.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {/* Spam trap. The name must not resemble a real field, or browsers autofill it and the lead is dropped. */}
      <input
        type="text"
        name="hp_check"
        tabIndex={-1}
        autoComplete="off"
        className="contact-form__trap"
        aria-hidden="true"
      />

      <div className="contact-form__field">
        <label htmlFor="cf-name" className="contact-form__label">
          Nombre
        </label>
        <input
          id="cf-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="contact-form__input"
          placeholder="Tu nombre completo"
        />
      </div>

      <div className="contact-form__field">
        <label htmlFor="cf-email" className="contact-form__label">
          Email
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="contact-form__input"
          placeholder="tu@empresa.com"
        />
      </div>

      <div className="contact-form__field">
        <label htmlFor="cf-company" className="contact-form__label">
          Empresa <span className="contact-form__optional">opcional</span>
        </label>
        <input
          id="cf-company"
          name="company"
          type="text"
          autoComplete="organization"
          className="contact-form__input"
          placeholder="Nombre de tu empresa"
        />
      </div>

      <fieldset className="contact-form__field contact-form__fieldset">
        <legend className="contact-form__label">¿Qué te trae?</legend>
        <div className="contact-form__radios">
          {INTEREST_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="contact-form__radio"
              htmlFor={`cf-interest-${option.value}`}
            >
              <input
                id={`cf-interest-${option.value}`}
                type="radio"
                name="interest"
                value={option.value}
                required
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="contact-form__field">
        <label htmlFor="cf-message" className="contact-form__label">
          Mensaje <span className="contact-form__optional">opcional</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={3}
          className="contact-form__input contact-form__textarea"
          placeholder="Cuéntanos sobre tu empresa o proyecto y cómo podemos ayudarte"
        />
      </div>

      {status === "error" && (
        <p className="contact-form__error">{errorMsg}</p>
      )}

      {status === "sent" ? (
        <p className="contact-form__success">
          Mensaje enviado. Te contactaremos pronto.
        </p>
      ) : (
        <button
          type="submit"
          className="btn btn--vermillion contact-form__submit"
          disabled={status === "sending"}
        >
          {status === "sending"
            ? "Enviando..."
            : "Agendar Consulta Gratuita"}
        </button>
      )}
    </form>
  );
}
