import { NextResponse } from "next/server";
import { z } from "zod";
import { getGmailTransport, getRecipientEmail, getSenderEmail, sendMailWithTimeout } from "@/lib/mailer";
import { site } from "@/constants/site";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  subject: z.string().min(3),
  message: z.string().min(10)
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    const transporter = getGmailTransport();
    const recipient = getRecipientEmail();
    const sender = getSenderEmail();

    if (!transporter || !sender) {
      return NextResponse.json(
        { success: false, message: `Gmail SMTP is not configured. Set EMAIL_USER to ${site.smtpUser} and EMAIL_PASS to your Gmail App Password.` },
        { status: 500 }
      );
    }

    await sendMailWithTimeout(transporter, {
      from: { name: "Digital DK", address: sender },
      to: recipient,
      replyTo: data.email,
      subject: `Digital DK Contact: ${data.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #0f172a;">
          <h2>New contact submission</h2>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          <p><strong>Subject:</strong> ${data.subject}</p>
          <p><strong>Message:</strong><br />${data.message}</p>
        </div>
      ` 
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const isValidationError = error instanceof z.ZodError;
    const message = isValidationError
      ? "Please complete all required fields correctly."
      : error instanceof Error
        ? error.message
        : "Invalid form data.";
    const status = isValidationError ? 400 : 502;
    return NextResponse.json({ success: false, message }, { status });
  }
}
