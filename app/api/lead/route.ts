import { parseLead } from "../../../lib/lead";

export async function POST(request: Request) {
  const lead = parseLead(await request.json().catch(() => null));
  if (!lead) {
    return Response.json({ error: "Check your details and try again." }, { status: 400 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(8000),
        redirect: "error",
      });
      if (!response.ok) throw new Error("Webhook rejected the lead");
    } catch {
      console.error("MKC lead webhook delivery failed.");
      return Response.json({ error: "We couldn’t send your enquiry. Please try again." }, { status: 502 });
    }
  } else {
    console.info("MKC lead accepted. LEAD_WEBHOOK_URL is not configured.");
  }

  return Response.json({ ok: true });
}
