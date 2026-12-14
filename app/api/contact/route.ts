import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// In-memory rate limiting store (per server instance)
const submissionStore = new Map<string, number>();

function escapeHtml(input: unknown): string {
  return String(input ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function pruneExpiredSubmissions() {
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  for (const [ip, timestamp] of submissionStore.entries()) {
    if (timestamp < cutoff) {
      submissionStore.delete(ip);
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    pruneExpiredSubmissions();

    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded
      ? forwarded.split(",")[0].trim()
      : request.headers.get("x-real-ip") || "unknown";

    if (submissionStore.has(ip)) {
      return NextResponse.json(
        {
          error:
            "You have already submitted a contact request. Please wait 24 hours before submitting again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, company, inquiryType, budget, timeline, message } = body ?? {};

    if (!name || !email || !inquiryType) {
      return NextResponse.json(
        { error: "Name, email, and inquiry type are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (typeof email !== "string" || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    const userAgent = request.headers.get("user-agent") || "unknown";
    const safeName = escapeHtml(String(name).trim());
    const safeEmail = escapeHtml(email.trim());
    const safeCompany = company ? escapeHtml(String(company).trim()) : "";
    const safeInquiryType = escapeHtml(String(inquiryType).trim());
    const safeBudget = budget ? escapeHtml(String(budget).trim()) : "";
    const safeTimeline = timeline ? escapeHtml(String(timeline).trim()) : "";
    const safeMessage = message ? escapeHtml(String(message).trim()) : "";
    const safeIp = escapeHtml(ip);
    const safeUserAgent = escapeHtml(userAgent);

    if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
      return NextResponse.json(
        {
          error:
            "Email delivery is currently unavailable. Please email hi@jubairamin.pro directly.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number.parseInt(process.env.SMTP_PORT || "587", 10),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const emailBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #f7f6f4;">
        <div style="background-color: #ffffff; border: 1px solid #d5d3ce; border-radius: 12px; padding: 28px;">
          <h1 style="color: #18191d; margin: 0 0 20px 0; font-size: 22px;">New Portfolio Inquiry</h1>

          <div style="border-left: 3px solid #c81e2b; padding-left: 14px; margin: 18px 0;">
            <p style="margin: 6px 0; color: #38393e;"><strong>Name:</strong> ${safeName}</p>
            <p style="margin: 6px 0; color: #38393e;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #c81e2b;">${safeEmail}</a></p>
            ${safeCompany ? `<p style="margin: 6px 0; color: #38393e;"><strong>Company:</strong> ${safeCompany}</p>` : ""}
          </div>

          <div style="border-left: 3px solid #18191d; padding-left: 14px; margin: 18px 0;">
            <p style="margin: 6px 0; color: #38393e;"><strong>Inquiry Type:</strong> ${safeInquiryType}</p>
            ${safeBudget ? `<p style="margin: 6px 0; color: #38393e;"><strong>Budget:</strong> ${safeBudget}</p>` : ""}
            ${safeTimeline ? `<p style="margin: 6px 0; color: #38393e;"><strong>Timeline:</strong> ${safeTimeline}</p>` : ""}
          </div>

          ${
            safeMessage
              ? `<div style="background-color: #f7f6f4; border: 1px solid #d5d3ce; border-radius: 8px; padding: 14px; margin: 18px 0;">
                  <p style="margin: 0 0 6px 0; font-weight: 600; color: #18191d;">Message</p>
                  <p style="margin: 0; white-space: pre-wrap; color: #38393e; line-height: 1.6;">${safeMessage}</p>
                </div>`
              : ""
          }

          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #d5d3ce; color: #52535a; font-size: 12px;">
            <p style="margin: 3px 0;"><strong>IP:</strong> ${safeIp}</p>
            <p style="margin: 3px 0;"><strong>Submitted:</strong> ${escapeHtml(new Date().toISOString())}</p>
            <p style="margin: 3px 0;"><strong>User Agent:</strong> ${safeUserAgent}</p>
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Jubair Amin Portfolio" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      replyTo: email.trim(),
      subject: `Portfolio Inquiry: ${String(inquiryType).trim()} (${String(name).trim()})`,
      html: emailBody,
    });

    submissionStore.set(ip, Date.now());

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out. I will get back to you within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again later." },
      { status: 500 }
    );
  }
}
