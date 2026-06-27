import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    // Get client IP for rate limiting
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";

    // Rate limiting
    const rateLimitResult = rateLimit(ip);
    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please wait a minute before trying again.",
        },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": rateLimitResult.resetTime.toString(),
          },
        }
      );
    }

    // Parse body
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid request body." },
        { status: 400 }
      );
    }

    // Validate with Zod
    const validation = contactSchema.safeParse(body);
    if (!validation.success) {
      const errors = validation.error.flatten().fieldErrors;
      const firstError = Object.values(errors).flat()[0] || "Invalid form data.";
      return NextResponse.json(
        { success: false, message: firstError },
        { status: 422 }
      );
    }

    const { name, email, message, honeypot } = validation.data;

    // Honeypot check — bots fill hidden fields
    if (honeypot && honeypot.length > 0) {
      // Silently return success to fool bots
      return NextResponse.json({ success: true, message: "Message sent!" });
    }

    // Additional spam keywords check
    const spamKeywords = ["casino", "viagra", "click here", "free money", "lottery", "winner"];
    const messageLower = message.toLowerCase();
    const isSpam = spamKeywords.some((keyword) => messageLower.includes(keyword));
    if (isSpam) {
      return NextResponse.json(
        { success: false, message: "Your message was flagged as spam." },
        { status: 422 }
      );
    }

    // Send email via Resend (if API key is configured)
    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_EMAIL || "drushtimorye@gmail.com";

    if (resendApiKey && resendApiKey !== "re_placeholder") {
      try {
        const { Resend } = await import("resend");
        const resend = new Resend(resendApiKey);

        await resend.emails.send({
          from: "Portfolio Contact <noreply@drushtimorye.com>",
          to: [recipientEmail],
          replyTo: email,
          subject: `New message from ${name} — Portfolio`,
          html: `
            <!DOCTYPE html>
            <html>
              <head>
                <meta charset="utf-8" />
                <title>New Contact Message</title>
              </head>
              <body style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1a1a1a;">
                <div style="background: linear-gradient(135deg, #F26953, #0BBDC6); padding: 24px; border-radius: 12px 12px 0 0;">
                  <h1 style="color: white; margin: 0; font-size: 22px;">New Portfolio Inquiry 🎨</h1>
                </div>
                <div style="background: #f9f9f9; padding: 28px; border-radius: 0 0 12px 12px; border: 1px solid #eee;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="padding: 8px 0; width: 100px;">
                        <strong style="color: #F26953;">Name:</strong>
                      </td>
                      <td style="padding: 8px 0;">${name}</td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0;">
                        <strong style="color: #F26953;">Email:</strong>
                      </td>
                      <td style="padding: 8px 0;">
                        <a href="mailto:${email}" style="color: #0BBDC6;">${email}</a>
                      </td>
                    </tr>
                  </table>
                  <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
                  <strong style="color: #F26953; display: block; margin-bottom: 12px;">Message:</strong>
                  <div style="background: white; border-radius: 8px; padding: 16px; border-left: 4px solid #F26953; white-space: pre-wrap; line-height: 1.6;">
                    ${message}
                  </div>
                  <p style="color: #999; font-size: 12px; margin-top: 24px; text-align: center;">
                    Sent from drushtimorye.com portfolio contact form
                  </p>
                </div>
              </body>
            </html>
          `,
        });
      } catch (emailError) {
        console.error("Email send error:", emailError);
        // Don't fail the request if email sending fails — log it
        // In production, you'd want to store the submission in a DB as fallback
      }
    } else {
      // Log to console in development when no API key
      console.log("📨 Contact form submission (no email API key):", {
        name,
        email,
        message: message.slice(0, 100),
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been received! I'll get back to you soon. ✨",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}

// Block non-POST methods
export async function GET() {
  return NextResponse.json({ message: "Method not allowed." }, { status: 405 });
}
