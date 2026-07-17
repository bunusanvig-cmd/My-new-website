import nodemailer from "nodemailer";
import { site } from "@/constants/site";

export function getGmailTransport() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass || user !== site.smtpUser) return null;

  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user,
      pass
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000
  });
}

export function getRecipientEmail() {
  return site.email;
}

export function getSenderEmail() {
  return site.smtpUser;
}

export async function sendMailWithTimeout(
  transport: ReturnType<typeof getGmailTransport>,
  message: Parameters<NonNullable<ReturnType<typeof getGmailTransport>>["sendMail"]>[0],
  timeoutMs = 15000
) {
  if (!transport) {
    throw new Error("Missing Gmail SMTP configuration.");
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("Email send timed out.")), timeoutMs);
  });

  try {
    return await Promise.race([transport.sendMail(message), timeout]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
