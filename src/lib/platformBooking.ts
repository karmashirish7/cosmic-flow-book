/**
 * Talks to this site's Worker (/api/booking…), which forwards to the
 * Astro Consult dashboard. When the dashboard can't be reached the site keeps
 * working the old way (fixed time list, WhatsApp only), so a client is never
 * stuck.
 */

export type SlotsResult = { status: "ok"; times: string[] } | { status: "fallback" };

export async function fetchFreeTimes(service: string, date: string, signal?: AbortSignal): Promise<SlotsResult> {
  try {
    const res = await fetch(`/api/booking/slots?${new URLSearchParams({ service, date })}`, { signal });
    if (!res.ok) return { status: "fallback" };
    const data = (await res.json()) as { slots?: { time: string }[] };
    if (!Array.isArray(data.slots)) return { status: "fallback" };
    return { status: "ok", times: data.slots.map((s) => s.time) };
  } catch (err) {
    if ((err as Error).name === "AbortError") throw err;
    return { status: "fallback" };
  }
}

export type HoldResult =
  /** Saved in the dashboard; the slot is held while payment is checked. */
  | { status: "held"; bookingId: string }
  /** The client must change something (time taken, invalid email, …). */
  | { status: "rejected"; message: string; timeTaken: boolean }
  /** Dashboard unreachable / not set up: carry on with WhatsApp only. */
  | { status: "offline" };

const REJECT_CODES = new Set(["SLOT_TAKEN", "OUTSIDE_HOURS", "BLOCKED", "TOO_SOON", "TOO_FAR", "INVALID_INPUT", "RATE_LIMITED"]);
const TIME_CODES = new Set(["SLOT_TAKEN", "OUTSIDE_HOURS", "BLOCKED", "TOO_SOON", "TOO_FAR"]);

export async function holdBooking(data: Record<string, string>): Promise<HoldResult> {
  try {
    const res = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const body = (await res.json().catch(() => ({}))) as { booking_id?: string; error?: { code?: string; message?: string } };
    if (res.ok && body.booking_id) return { status: "held", bookingId: body.booking_id };
    const code = body.error?.code ?? "";
    if (REJECT_CODES.has(code)) {
      return {
        status: "rejected",
        timeTaken: TIME_CODES.has(code),
        message: TIME_CODES.has(code)
          ? "Sorry, that time is no longer available. Please pick another time."
          : body.error?.message?.replace(/^[a-z_]+: /, "") ?? "Please check your details.",
      };
    }
    return { status: "offline" };
  } catch {
    return { status: "offline" };
  }
}
