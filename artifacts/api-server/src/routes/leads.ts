import { Router, type IRouter } from "express";
import { getUncachableResendClient } from "../lib/resendClient";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const SALES_INBOX = process.env["SALES_INBOX_EMAIL"] || "";

type LeadInput = {
  firstName?: string;
  lastName?: string;
  email?: string;
  gymName?: string;
  phone?: string;
};

function isValidEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitize(input: LeadInput): {
  firstName: string;
  lastName: string;
  email: string;
  gymName: string;
  phone: string;
} {
  return {
    firstName: (input.firstName || "").trim().slice(0, 100),
    lastName: (input.lastName || "").trim().slice(0, 100),
    email: (input.email || "").trim().slice(0, 200),
    gymName: (input.gymName || "").trim().slice(0, 200),
    phone: (input.phone || "").trim().slice(0, 50),
  };
}

async function sendLeadEmails(
  kind: "free-trial" | "demo",
  data: ReturnType<typeof sanitize>,
) {
  const { client, fromEmail } = await getUncachableResendClient();

  const fullName = `${data.firstName} ${data.lastName}`.trim() || "there";
  const isTrial = kind === "free-trial";
  const subjectUser = isTrial
    ? "Welcome to Core X — your free trial is ready"
    : "Your Core X demo request has been received";

  const userHtml = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;padding:32px;background:#0f172a;color:#e2e8f0;border-radius:12px;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:24px;">
        <div style="width:36px;height:36px;background:#2563eb;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:20px;">X</div>
        <span style="color:#fff;font-weight:900;font-size:22px;">Core X</span>
      </div>
      <h1 style="color:#fff;font-size:24px;margin:0 0 16px;">Hi ${escapeHtml(fullName)},</h1>
      <p style="color:#cbd5e1;line-height:1.6;font-size:15px;">
        ${
          isTrial
            ? `Thanks for starting your <strong style="color:#fff;">14-day free trial</strong> of Core X! Our onboarding team will reach out within the next few hours to help you set up <strong style="color:#fff;">${escapeHtml(data.gymName || "your gym")}</strong>.`
            : `Thanks for booking a demo of Core X! Our team will contact you within 24 hours to schedule a 30-minute walkthrough for <strong style="color:#fff;">${escapeHtml(data.gymName || "your gym")}</strong>.`
        }
      </p>
      <div style="background:#1e293b;border:1px solid #334155;border-radius:8px;padding:16px;margin:24px 0;">
        <div style="color:#94a3b8;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Your details</div>
        <div style="color:#fff;font-size:14px;line-height:1.8;">
          <strong>Email:</strong> ${escapeHtml(data.email)}<br/>
          ${data.phone ? `<strong>Phone:</strong> ${escapeHtml(data.phone)}<br/>` : ""}
          ${data.gymName ? `<strong>Gym:</strong> ${escapeHtml(data.gymName)}` : ""}
        </div>
      </div>
      <p style="color:#64748b;font-size:13px;">— The Core X Team</p>
    </div>
  `;

  const internalHtml = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;">
      <h2>New ${isTrial ? "free trial signup" : "demo request"}</h2>
      <table style="border-collapse:collapse;width:100%;margin-top:12px;">
        <tr><td style="padding:6px 12px;border:1px solid #e2e8f0;background:#f8fafc;"><strong>Name</strong></td><td style="padding:6px 12px;border:1px solid #e2e8f0;">${escapeHtml(fullName)}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e2e8f0;background:#f8fafc;"><strong>Email</strong></td><td style="padding:6px 12px;border:1px solid #e2e8f0;">${escapeHtml(data.email)}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e2e8f0;background:#f8fafc;"><strong>Phone</strong></td><td style="padding:6px 12px;border:1px solid #e2e8f0;">${escapeHtml(data.phone || "—")}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e2e8f0;background:#f8fafc;"><strong>Gym</strong></td><td style="padding:6px 12px;border:1px solid #e2e8f0;">${escapeHtml(data.gymName || "—")}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #e2e8f0;background:#f8fafc;"><strong>Source</strong></td><td style="padding:6px 12px;border:1px solid #e2e8f0;">${kind}</td></tr>
      </table>
    </div>
  `;

  // Send confirmation to the lead
  const userSend = await client.emails.send({
    from: `Core X <${fromEmail}>`,
    to: data.email,
    subject: subjectUser,
    html: userHtml,
    replyTo: SALES_INBOX || undefined,
  });

  // Optionally notify sales team
  let internalSend: { error?: unknown } | null = null;
  if (SALES_INBOX) {
    internalSend = await client.emails.send({
      from: `Core X Leads <${fromEmail}>`,
      to: SALES_INBOX,
      subject: `[Core X] ${isTrial ? "Free trial" : "Demo"} — ${fullName} (${data.gymName || "no gym"})`,
      html: internalHtml,
      replyTo: data.email,
    });
  }

  return { userSend, internalSend };
}

router.post("/free-trial", async (req, res) => {
  const data = sanitize(req.body as LeadInput);
  if (!data.firstName || !data.lastName || !data.gymName) {
    return res
      .status(400)
      .json({ error: "First name, last name, and gym name are required." });
  }
  if (!isValidEmail(data.email)) {
    return res.status(400).json({ error: "A valid email is required." });
  }

  try {
    const result = await sendLeadEmails("free-trial", data);
    if ((result.userSend as { error?: unknown })?.error) {
      logger.error(
        { err: (result.userSend as { error: unknown }).error },
        "Resend rejected free-trial confirmation",
      );
      return res
        .status(502)
        .json({ error: "Could not send confirmation email. Please try again." });
    }
    return res.json({ ok: true });
  } catch (err) {
    logger.error({ err }, "Failed to process free trial signup");
    return res.status(500).json({ error: "Server error. Please try again." });
  }
});

router.post("/demo", async (req, res) => {
  const data = sanitize(req.body as LeadInput);
  if (!data.firstName || !data.lastName || !data.gymName) {
    return res
      .status(400)
      .json({ error: "First name, last name, and gym name are required." });
  }
  if (!isValidEmail(data.email)) {
    return res.status(400).json({ error: "A valid email is required." });
  }

  try {
    const result = await sendLeadEmails("demo", data);
    if ((result.userSend as { error?: unknown })?.error) {
      logger.error(
        { err: (result.userSend as { error: unknown }).error },
        "Resend rejected demo confirmation",
      );
      return res
        .status(502)
        .json({ error: "Could not send confirmation email. Please try again." });
    }
    return res.json({ ok: true });
  } catch (err) {
    logger.error({ err }, "Failed to process demo request");
    return res.status(500).json({ error: "Server error. Please try again." });
  }
});

export default router;
