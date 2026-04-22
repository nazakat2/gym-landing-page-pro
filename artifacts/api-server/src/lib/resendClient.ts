import { Resend } from "resend";

// Resend integration via Replit connector — credentials fetched fresh per call.
let connectionSettings:
  | {
      settings: { api_key?: string; from_email?: string };
    }
  | undefined;

async function getCredentials(): Promise<{ apiKey: string; fromEmail?: string }> {
  const hostname = process.env["REPLIT_CONNECTORS_HOSTNAME"];
  const xReplitToken = process.env["REPL_IDENTITY"]
    ? "repl " + process.env["REPL_IDENTITY"]
    : process.env["WEB_REPL_RENEWAL"]
      ? "depl " + process.env["WEB_REPL_RENEWAL"]
      : null;

  if (!xReplitToken) {
    throw new Error("X-Replit-Token not found for repl/depl");
  }
  if (!hostname) {
    throw new Error("REPLIT_CONNECTORS_HOSTNAME not set");
  }

  const data = await fetch(
    `https://${hostname}/api/v2/connection?include_secrets=true&connector_names=resend`,
    {
      headers: {
        Accept: "application/json",
        "X-Replit-Token": xReplitToken,
      },
    },
  ).then((res) => res.json());

  connectionSettings = data?.items?.[0];

  if (!connectionSettings || !connectionSettings.settings.api_key) {
    throw new Error("Resend not connected");
  }
  return {
    apiKey: connectionSettings.settings.api_key,
    fromEmail: connectionSettings.settings.from_email,
  };
}

export async function getUncachableResendClient(): Promise<{
  client: Resend;
  fromEmail: string;
}> {
  const { apiKey, fromEmail } = await getCredentials();
  // Resend requires a verified sender domain. Personal email domains (gmail.com,
  // yahoo.com, etc.) are not allowed. If the configured from_email isn't on a
  // verified domain, fall back to Resend's universal sandbox sender.
  const PERSONAL_DOMAINS = [
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com",
    "icloud.com",
    "live.com",
    "aol.com",
  ];
  const domain = fromEmail?.split("@")[1]?.toLowerCase();
  const safeFrom =
    fromEmail && domain && !PERSONAL_DOMAINS.includes(domain)
      ? fromEmail
      : "onboarding@resend.dev";

  return {
    client: new Resend(apiKey),
    fromEmail: safeFrom,
  };
}
