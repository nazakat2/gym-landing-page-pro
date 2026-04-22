const API_BASE = `${import.meta.env.BASE_URL}api`;

export type LeadPayload = {
  firstName: string;
  lastName: string;
  email: string;
  gymName: string;
  phone?: string;
};

async function postLead(path: string, payload: LeadPayload): Promise<void> {
  const res = await fetch(`${API_BASE}/leads/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || `Request failed (${res.status})`);
  }
}

export const submitFreeTrial = (payload: LeadPayload) => postLead("free-trial", payload);
export const submitDemo = (payload: LeadPayload) => postLead("demo", payload);
