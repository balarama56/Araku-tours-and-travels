import { appendFile, mkdir } from "node:fs/promises";
import { guidePlaces, places } from "../../data";
import { enquiryHtml } from "./email";

// Only send the validated fields used by the two site forms.
const fields = [
  "Name",
  "Phone",
  "Message",
  "Package",
  "destinations",
  "Travel date",
  "Return date",
  "Pickup location",
  "Adults",
  "Children",
  "Preferred vehicle",
  "Accommodation",
  "Budget range",
  "Additional requirements",
];

async function notifyTeam(values: Record<string, string>, received: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  const recipient = process.env.ENQUIRY_TO;
  if (!key || !from || !recipient) return "unconfigured";
  const subject =
    values.source === "contact"
      ? "New contact enquiry"
      : "New trip quote request";
  const lines = fields
    .filter((field) => values[field])
    .map(
      (field) =>
        (field === "destinations" ? "Destinations" : field) +
        ": " +
        values[field].replace(/\r?\n/g, "\n  "),
    );
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + key,
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        subject: "Araku Tours & Travels | " + subject,
        html: enquiryHtml(subject, received, values, fields),
        text: [subject, received, "", ...lines].join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok && (await response.json()).id) return "accepted";
  } catch {
    // Do not log credentials or traveller details.
  }
  return "failed";
}

async function saveEnquiry(values: Record<string, string>) {
  const received = new Date().toISOString();
  const emailStatus = await notifyTeam(values, received);
  if (emailStatus !== "accepted") console.warn("Enquiry email: " + emailStatus);
  // Workers have no durable local file storage. Never acknowledge an unsaved enquiry.
  if (process.env.CF_ENQUIRY_RUNTIME === "worker") {
    const saved = emailStatus === "accepted";
    return Response.json({saved}, {status: saved ? 200 : 503});
  }
  try {
    await mkdir("private", { recursive: true });
    await appendFile(
      "private/enquiries.jsonl",
      JSON.stringify({ ...values, received, emailStatus }) + "\n",
      { mode: 0o600 },
    );
    return Response.json({ saved: true });
  } catch {
    if (emailStatus === "accepted") return Response.json({ saved: true });
    return Response.json({ saved: false }, { status: 503 });
  }
}
export async function POST(request: Request) {
  const fail = () => new Response(null, { status: 400 });
  if (
    !request.headers.get("content-type")?.startsWith("application/json") ||
    Number(request.headers.get("content-length")) > 16000
  )
    return fail();
  const v = await request.json().catch(() => null);
  if (
    !v ||
    Object.keys(v).length > 13 ||
    Object.values(v).some((x) => typeof x !== "string" || x.length > 500)
  )
    return fail();
  if (v.source === "contact") {
    const { Name, Phone, Message, destinations } = v;
    if (
      !Name?.trim() ||
      Name.length > 90 ||
      !/^\+?\d{7,15}$/.test(Phone) ||
      !Message?.trim() ||
      !(
        destinations === "Undecided" ||
        guidePlaces.some((p) => p.name === destinations)
      )
    )
      return fail();
    return saveEnquiry({
      source: "contact",
      Name: Name.trim(),
      Phone,
      Message: Message.trim(),
      destinations,
    });
  }
  const date = v["Travel date"],
    today = new Date().toLocaleDateString("sv-SE", {
      timeZone: "Asia/Kolkata",
    });
  if (
    !v.Name?.trim() ||
    !v["Pickup location"]?.trim() ||
    !/^\+?\d{7,15}$/.test(v.Phone) ||
    !/^\d{4}-\d\d-\d\d$/.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date ||
    date < today ||
    !v.destinations
      ?.split(", ")
      .every((n: string) => places.some((p) => p.name === n))
  )
    return fail();
  const end = v["Return date"];
  if (
    end !== undefined &&
    (!/^\d{4}-\d\d-\d\d$/.test(end) ||
      !Number.isFinite(Date.parse(end)) ||
      new Date(end).toISOString().slice(0, 10) !== end ||
      end < date)
  )
    return fail();
  for (const k of ["Adults", "Children"])
    if (!/^\d+$/.test(v[k]) || +v[k] > 100 || +v[k] < (k === "Adults" ? 1 : 0))
      return fail();
  return saveEnquiry(v);
}
