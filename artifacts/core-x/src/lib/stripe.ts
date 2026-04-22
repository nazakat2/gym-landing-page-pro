export type PlanKey = "starter" | "growth" | "pro";
export type Interval = "month" | "year";

const API_BASE = `${import.meta.env.BASE_URL}api`;

export async function startCheckout(plan: PlanKey, interval: Interval): Promise<void> {
  const res = await fetch(`${API_BASE}/stripe/create-checkout-session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      plan,
      interval,
      origin: window.location.origin,
    }),
  });

  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || `Checkout failed (${res.status})`);
  }

  const data = (await res.json()) as { url?: string };
  if (!data.url) throw new Error("No checkout URL returned by server.");
  window.location.href = data.url;
}

export async function getSession(sessionId: string): Promise<{
  id: string;
  status: string | null;
  payment_status: string;
  customer_email: string | null;
  amount_total: number | null;
  currency: string | null;
  metadata: Record<string, string>;
}> {
  const res = await fetch(
    `${API_BASE}/stripe/session/${encodeURIComponent(sessionId)}`,
  );
  if (!res.ok) throw new Error(`Failed to load session (${res.status})`);
  return res.json();
}
