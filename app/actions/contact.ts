"use server";

import nodemailer from "nodemailer";

const INTEREST_LABELS: Record<string, string> = {
  procesos: "Optimizar procesos y operación",
  administrativa: "Delegar la gestión administrativa",
  contable: "Soporte contable y tributario",
  conversar: "Quiero conversar primero",
};

function clean(value: FormDataEntryValue | null, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function cleanSingleLine(value: FormDataEntryValue | null, maxLength: number) {
  return clean(value, maxLength).replace(/\s+/g, " ");
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function sendContactForm(formData: FormData) {
  const trap = cleanSingleLine(formData.get("hp_check"), 200);
  const name = cleanSingleLine(formData.get("name"), 120);
  const email = cleanSingleLine(formData.get("email"), 254);
  const company = cleanSingleLine(formData.get("company"), 160);
  const interest = cleanSingleLine(formData.get("interest"), 40);
  const message = clean(formData.get("message"), 2000);

  if (trap) {
    console.warn("Contact form: submission dropped by spam trap");
    return { success: true, ignored: true };
  }

  if (!name || !email || !isValidEmail(email) || !INTEREST_LABELS[interest]) {
    return { success: false, error: "Faltan campos requeridos." };
  }

  const interestLabel = INTEREST_LABELS[interest];

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const bodyLines = [
    `Nombre: ${name}`,
    `Email: ${email}`,
    company ? `Empresa: ${company}` : null,
    `Interés: ${interestLabel}`,
    message ? `\nMensaje:\n${message}` : null,
  ].filter(Boolean);

  try {
    await transporter.sendMail({
      from: `"Methodica Web" <${process.env.GMAIL_USER}>`,
      to: "hola@methodica.pe",
      replyTo: email,
      subject: `Consulta de ${name}${company ? ` — ${company}` : ""} · ${interestLabel}`,
      text: bodyLines.join("\n"),
    });

    return { success: true };
  } catch (err) {
    console.error("Contact form error:", err);
    return { success: false, error: "No se pudo enviar el mensaje." };
  }
}
