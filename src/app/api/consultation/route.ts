import { NextResponse } from "next/server";
import { z } from "zod";
import { getGmailTransport, getRecipientEmail, getSenderEmail, sendMailWithTimeout } from "@/lib/mailer";
import { site } from "@/constants/site";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  businessName: z.string().min(2),
  website: z.string().optional(),
  preferredDate: z.string().min(1),
  preferredTime: z.string().min(1),
  goal: z.string().min(5),
  budget: z.string().min(1),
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
      subject: `Consultation Request: ${data.businessName}`,
      text: JSON.stringify(data, null, 2)
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const isValidationError = error instanceof z.ZodError;
    const message = isValidationError
      ? "Please complete all required fields correctly."
      : error instanceof Error
        ? error.message
        : "Invalid consultation data.";
    const status = isValidationError ? 400 : 502;
    return NextResponse.json({ success: false, message }, { status });
  }
}
