"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { guidePlaces, phone } from "../data";

export function EnquiryForm() {
  const [status, setStatus] = useState("idle");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const busy = status === "saving";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || status === "saved") return;
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const Name = read("Name"),
      Phone = read("Phone").replace(/[\s()-]/g, ""),
      destinations = read("destinations"),
      Message = read("Message");
    if (!Name || !Message || !/^\+?\d{7,15}$/.test(Phone)) {
      setError(
        "Enter your name, a phone number with 7 to 15 digits and a message.",
      );
      return;
    }
    setStatus("saving");
    setError("");
    const text = [
      "Hello Araku Tours & Travels!",
      "Name: " + Name,
      "Phone: " + Phone,
      "Destination: " + destinations,
      Message,
    ].join("\n");
    setDraft("https://wa.me/" + phone + "?text=" + encodeURIComponent(text));
    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact",
          Name,
          Phone,
          destinations,
          Message,
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok || !(await response.json()).saved) throw Error();
      setStatus("saved");
    } catch {
      setStatus("failed");
      setError(
        "We couldn’t confirm receipt. Try again or contact us directly.",
      );
    }
  }
  const saved = status === "saved";
  return (
    <form
      className="contact-form"
      onSubmit={submit}
      onChange={() => {
        setStatus("idle");
        setDraft("");
        setError("");
      }}
    >
      <h2>
        Send an <em>enquiry</em>
      </h2>
      <fieldset disabled={busy || saved}>
        <label>
          Your name
          <input
            name="Name"
            required
            maxLength={90}
            autoComplete="name"
            placeholder="Full name"
          />
        </label>
        <label>
          Phone number
          <input
            name="Phone"
            type="tel"
            autoComplete="tel"
            maxLength={24}
            required
            placeholder="+91 00000 00000"
          />
        </label>
        <label>
          Destination
          <select name="destinations">
            <option value="Undecided">Help me choose</option>
            {guidePlaces.map((p) => (
              <option key={p.slug}>{p.name}</option>
            ))}
          </select>
        </label>
        <label>
          Message
          <textarea
            name="Message"
            rows={4}
            required
            maxLength={500}
            placeholder="Tell us your dates, group size, pickup city or any questions you have."
          />
        </label>
      </fieldset>
      <small>
        We save your details to respond to your enquiry.{" "}
        <a href="/policies#privacy">Privacy policy</a>
      </small>
      <div role="status">
        {saved && "Enquiry received. Your trip is not yet booked."}
        {busy && "Saving your enquiry…"}
      </div>
      {error && <div role="alert">{error}</div>}
      <div className="contact-controls">
        {saved ? (
          <button
            type="button"
            onClick={(event) => {
              event.currentTarget.form?.reset();
              setStatus("idle");
              setDraft("");
            }}
          >
            New enquiry
          </button>
        ) : (
          <button type="submit" disabled={busy} className="pill">
            Send enquiry <ArrowUpRight size={16} />
          </button>
        )}
        {phone && draft && !busy && (
          <a href={draft} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={16} />
            Open WhatsApp draft
          </a>
        )}
      </div>
    </form>
  );
}
