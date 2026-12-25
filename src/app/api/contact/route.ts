import { NextRequest, NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Silently accept bot submissions hitting the hidden honeypot field
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";
  if (honeypot) {
    return NextResponse.json({
      ok: true,
      mode: "delivered",
      channels: ["honeypot"],
    });
  }

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 180) : "";
  const message =
    typeof body.message === "string" ? body.message.trim().slice(0, 3000) : "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const telegramToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const telegramChatId = process.env.TELEGRAM_CHAT_ID?.trim();
  const ntfyTopic = process.env.NTFY_TOPIC?.trim();

  const hasResend = Boolean(resendKey);
  const hasTelegram = Boolean(telegramToken && telegramChatId);
  const hasNtfy = Boolean(ntfyTopic);

  if (!hasResend && !hasTelegram && !hasNtfy) {
    return NextResponse.json({
      ok: true,
      mode: "mailto_fallback",
      channels: [],
    });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || PROFILE.email;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  const plainText = [
    `New Portfolio Inquiry`,
    `Name: ${name}`,
    `Email: ${email}`,
    ``,
    `Message:`,
    message,
  ].join("\n");

  const tasks: { channel: string; promise: Promise<Response> }[] = [];

  if (hasResend && resendKey) {
    tasks.push({
      channel: "email",
      promise: fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: plainText,
          html: `
            <div style="font-family:Inter,system-ui,sans-serif;background:#07090F;color:#F8FAFC;padding:24px;border-radius:12px;">
              <p style="color:#F59E0B;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin:0 0 8px;">New Portfolio Inquiry</p>
              <h2 style="margin:0 0 16px;font-size:20px;">${escapeHtml(name)}</h2>
              <p style="margin:0 0 6px;font-size:14px;color:#94A3B8;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color:#38BDF8;">${escapeHtml(email)}</a></p>
              <hr style="border:none;border-top:1px solid rgba(255,255,255,0.1);margin:16px 0;" />
              <p style="white-space:pre-wrap;font-size:14px;line-height:1.6;margin:0;">${escapeHtml(message)}</p>
            </div>
          `,
        }),
      }),
    });
  }

  if (hasTelegram && telegramToken && telegramChatId) {
    tasks.push({
      channel: "telegram",
      promise: fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text: `🔔 Portfolio Inquiry\n\n👤 Name: ${name}\n📧 Email: ${email}\n\n💬 ${message}`,
        }),
      }),
    });
  }

  if (hasNtfy && ntfyTopic) {
    tasks.push({
      channel: "ntfy",
      promise: fetch(`https://ntfy.sh/${encodeURIComponent(ntfyTopic)}`, {
        method: "POST",
        headers: {
          Title: `Portfolio Inquiry from ${name}`,
          Priority: "high",
          Tags: "envelope,sparkles",
        },
        body: plainText,
      }),
    });
  }

  const settled = await Promise.allSettled(tasks.map((t) => t.promise));
  const deliveredChannels: string[] = [];

  settled.forEach((result, idx) => {
    if (result.status === "fulfilled" && result.value.ok) {
      deliveredChannels.push(tasks[idx].channel);
    }
  });

  if (deliveredChannels.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        error: `Notification service temporarily unavailable. Please email ${toEmail} directly.`,
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    mode: "delivered",
    channels: deliveredChannels,
  });
}
