// Data/API layer. With no NEXT_PUBLIC_API_BASE_URL it runs in local demo mode (nothing is stored or sent).
// Set NEXT_PUBLIC_API_BASE_URL to your Azure Functions / API endpoint to go live; pages need no changes.
import { logEvent } from "./logger";

const BASE = process.env.NEXT_PUBLIC_API_BASE_URL;
export const isDemoMode = !BASE;

export async function submitForm(kind, values) {
  if (isDemoMode) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    logEvent("form.demo_submit", { kind });
    return { ok: true, demo: true };
  }
  const response = await fetch(`${BASE}/forms/${kind}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
  if (!response.ok) throw new Error(`Form ${kind} failed with status ${response.status}`);
  logEvent("form.submitted", { kind });
  return { ok: true, demo: false };
}
