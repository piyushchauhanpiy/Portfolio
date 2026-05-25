import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactFormSchema } from "@/lib/validation";
import { sanitizeFormData } from "@/lib/sanitize";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "unknown";
    const { success, remaining } = rateLimit(ip);

    if (!success) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: { "X-RateLimit-Remaining": String(remaining) },
        }
      );
    }

    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors = parsed.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      return NextResponse.json(
        { error: "Validation failed", details: fieldErrors },
        { status: 400 }
      );
    }

    const sanitized = sanitizeFormData(parsed.data);
    const timestamp = new Date().toISOString();

    console.log("[Contact Submission]", {
      name: sanitized.name,
      email: sanitized.email,
      phone: sanitized.phone,
      message: sanitized.message ? "(provided)" : "(empty)",
      timestamp,
      ip,
    });

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipientEmail =
      process.env.CONTACT_EMAIL || "chauhanpiyush922@gmail.com";

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(smtpPort) || 587,
        secure: Number(smtpPort) === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: sanitized.email,
        subject: `New Contact: ${sanitized.name}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #6366f1;">New Contact Form Submission</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Name</td><td style="padding: 8px 0;">${sanitized.name}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Email</td><td style="padding: 8px 0;"><a href="mailto:${sanitized.email}">${sanitized.email}</a></td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Phone</td><td style="padding: 8px 0;">${sanitized.phone}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Message</td><td style="padding: 8px 0;">${sanitized.message || "N/A"}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Timestamp</td><td style="padding: 8px 0;">${timestamp}</td></tr>
            </table>
          </div>
        `,
      });
    } else {
      console.warn(
        "[Contact] SMTP not configured. Submission logged but email not sent."
      );
    }

    return NextResponse.json(
      {
        message:
          "Thank you for reaching out! I'll get back to you soon.",
        timestamp,
      },
      {
        status: 200,
        headers: { "X-RateLimit-Remaining": String(remaining) },
      }
    );
  } catch (error) {
    console.error("[Contact API Error]", error);
    return NextResponse.json(
      { error: "An internal server error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
