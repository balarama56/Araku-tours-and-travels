"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Plus,
  Minus,
  MessageCircle,
  MapPin,
  CalendarDays,
  CarFront,
  ClipboardCheck,
} from "lucide-react";
import { places, tours, phone } from "./data";
import "./trip.css";

const steps = [
  "Destinations",
  "Dates & travellers",
  "Preferences",
  "Review & contact",
];
const icons = [MapPin, CalendarDays, CarFront, ClipboardCheck];
const choices = {
  "Preferred vehicle": [
    "Recommend a vehicle",
    "Sedan",
    "SUV",
    "Tempo Traveller",
    "Mini bus",
    "Own transport",
  ],
  Accommodation: [
    "Recommend a stay",
    "Budget hotel",
    "Comfort hotel",
    "Premium hotel",
    "Resort",
    "Homestay",
    "No stay needed",
  ],
  "Budget range": [
    "Flexible",
    "Under ₹10,000",
    "₹10,000 – ₹25,000",
    "₹25,000 – ₹50,000",
    "₹50,000 – ₹1,00,000",
    "Above ₹1,00,000",
  ],
};
const defaults = {
  "Travel date": "",
  "Return date": "",
  Adults: "2",
  Children: "0",
  "Pickup location": "",
  "Preferred vehicle": choices["Preferred vehicle"][0],
  Accommodation: choices.Accommodation[0],
  "Budget range": choices["Budget range"][0],
  "Additional requirements": "",
  Name: "",
  Phone: "",
};
const today = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Kolkata" });
export function Planner() {
  const [step, go] = useState(0),
    [tour, select] = useState(""),
    [chosen, choose] = useState<number[]>([]),
    [data, update] = useState(defaults);
  const [error, warn] = useState(""),
    [busy, wait] = useState(false),
    [saved, save] = useState(false),
    [draft, share] = useState("");
  const [minDate, setMin] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const serial = useRef(0);
  function change() {
    warn("");
    share("");
    save(false);
  }
  function changeTour(name: string) {
    select(name);
    choose(tours.find((t) => t.name === name)?.route || []);
    change();
  }
  function move(n: number) {
    go(n);
    warn("");
    requestAnimationFrame(() => {
      const el = panel.current;
      el?.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
      if (
        el &&
        (el.getBoundingClientRect().top < 76 ||
          el.getBoundingClientRect().bottom > innerHeight)
      )
        el.scrollIntoView({ block: "start" });
    });
  }
  useEffect(() => {
    setMin(today());
    function route() {
      const hash =
        location.hash === "#plan-vizag-city-tour"
          ? "#plan-vizag-tour-packages"
          : location.hash;
      const t = tours.find((x) => "#plan-" + x.slug === hash);
      if (t) {
        serial.current++;
        wait(false);
        changeTour(t.name);
        go(0);
        document.getElementById("plan")?.scrollIntoView();
      }
    }
    route();
    function repeat(e: MouseEvent) {
      const a = (e.target as Element).closest("a");
      if (a?.hash === location.hash && a.hash.startsWith("#plan-")) route();
    }
    window.addEventListener("hashchange", route);
    document.addEventListener("click", repeat);
    return () => {
      window.removeEventListener("hashchange", route);
      document.removeEventListener("click", repeat);
    };
  }, []);
  function field(key: keyof typeof defaults) {
    return {
      name: key,
      value: data[key],
      onChange: (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >,
      ) => {
        change();
        update({ ...data, [key]: e.target.value });
      },
    };
  }
  const routeNames = chosen.map((i) => places[i].name).join(", ");
  const summary = [
    routeNames,
    [data["Travel date"], data["Return date"]]
      .map((date) =>
        date
          ? new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          : "",
      )
      .join(" → ") +
      " · " +
      data.Adults +
      (data.Adults === "1" ? " adult · " : " adults · ") +
      data.Children +
      (data.Children === "1" ? " child · " : " children · ") +
      data["Pickup location"],
    [
      data["Preferred vehicle"],
      data.Accommodation,
      data["Budget range"],
      data["Additional requirements"],
    ]
      .filter(Boolean)
      .join(" · "),
  ];
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || saved) return;
    if (!chosen.length)
      return warn("Choose at least one destination to continue.");
    if (step === 1) {
      if (
        data["Travel date"] < today() ||
        data["Return date"] < data["Travel date"]
      )
        return warn("Choose a valid departure and return date.");
      if (!data["Pickup location"].trim())
        return warn("Enter your pickup location.");
    }
    if (step < 3) return move(step + 1);
    const number = data.Phone.replace(/[\s()-]/g, "");
    if (!data.Name.trim() || !/^\+?\d{7,15}$/.test(number))
      return warn("Enter your name and a phone number with 7 to 15 digits.");
    const values = {
      Package: tour || "Custom trip",
      destinations: routeNames,
      ...data,
      Phone: number,
    };
    const message =
      "Hello Araku Tours & Travels! Please send a customized quote for this trip.\n" +
      Object.entries(values)
        .filter(([, v]) => v)
        .map(
          ([k, v]) =>
            (k === "destinations"
              ? "Destinations"
              : k === "Budget range"
                ? "Total group budget"
                : k) +
            " — " +
            v,
        )
        .join("\n");
    const id = ++serial.current;
    wait(true);
    warn("");
    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (id !== serial.current) return;
      if (response.status === 400) {
        warn("Please check your travel dates and contact information.");
        return;
      }
      if (!response.ok || !(await response.json()).saved) throw Error();
      if (id === serial.current) save(true);
    } catch {
      if (id === serial.current)
        warn(
          "We couldn’t save this request. Try again or share your draft via WhatsApp.",
        );
    } finally {
      if (id === serial.current) wait(false);
    }
    if (id === serial.current)
      share("https://wa.me/" + phone + "?text=" + encodeURIComponent(message));
  }
  return (
    <section id="plan" className="block">
      <img className="trip-backdrop" src="/tour-2.webp" alt="" loading="lazy" decoding="async" />
      <div className="trip-shell">
        <div className="trip-intro">
          <div className="eyebrow">Customized tour packages</div>
          <h2>Build your own trip</h2>
          <ol>
            {steps.map((name, i) => {
              const Icon = icons[i];
              return (
                <li key={name} aria-current={i === step ? "step" : undefined}>
                  <button
                    type="button"
                    disabled={i >= step || busy || saved}
                    onClick={() => move(i)}
                  >
                    <span>
                      {i < step || saved ? (
                        <Check size={18} />
                      ) : (
                        <Icon size={18} />
                      )}
                    </span>
                    {name}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        <div ref={panel} className="trip-panel">
          <div className="trip-progress">
            <span>
              {saved ? "Request saved" : "Step " + (step + 1) + " of 4"}
            </span>
            <div>
              <i style={{ width: (step + 1) * 25 + "%" }} />
            </div>
          </div>
          <form onSubmit={submit}>
            <div className="trip-page" key={saved ? "done" : step}>
              {saved ? (
                <>
                  <h3 tabIndex={-1}>Quote request saved</h3>
                  <p role="status">
                    Your request for {routeNames} is saved. Your booking is
                    still unconfirmed.
                  </p>
                </>
              ) : (
                <>
                  <h3 tabIndex={-1}>
                    {
                      [
                        "Where would you like to go?",
                        "When are you travelling?",
                        "How do you like to travel?",
                        "Review your trip",
                      ][step]
                    }
                  </h3>
                  {step === 0 && (
                    <>
                      <label>
                        Package
                        <select
                          name="Package"
                          value={tour}
                          onChange={(e) => changeTour(e.target.value)}
                        >
                          <option value="">Custom trip</option>
                          {tours.map((t) => (
                            <option key={t.slug}>{t.name}</option>
                          ))}
                        </select>
                      </label>
                      <p>Choose one or more destinations.</p>
                      <div className="trip-grid">
                        {places.map((p, i) => (
                          <label className="trip-place" key={p.slug}>
                            <input
                              type="checkbox"
                              checked={chosen.includes(i)}
                              onChange={() => {
                                change();
                                choose(
                                  chosen.includes(i)
                                    ? chosen.filter((n) => n !== i)
                                    : [...chosen, i],
                                );
                              }}
                            />
                            <img
                              loading="lazy"
                              src={"/tour-" + p.photo + ".webp"}
                              alt=""
                            />
                            <span>{p.name}</span>
                            <b>
                              {chosen.includes(i) ? (
                                <Check size={16} />
                              ) : (
                                <Plus size={16} />
                              )}
                            </b>
                          </label>
                        ))}
                      </div>
                    </>
                  )}
                  {step === 1 && (
                    <div className="trip-grid">
                      <label>
                        Travel date
                        <input
                          required
                          type="date"
                          min={minDate}
                          {...field("Travel date")}
                        />
                      </label>
                      <label>
                        Return date
                        <input
                          required
                          type="date"
                          min={data["Travel date"] || minDate}
                          {...field("Return date")}
                        />
                      </label>
                      {(["Adults", "Children"] as const).map((k) => {
                        const min = k === "Adults" ? 1 : 0;
                        return (
                          <div key={k} className="travellers">
                            <label htmlFor={"num" + k}>{k}</label>
                            <div>
                              {[-1, 1].map((d) => (
                                <button
                                  key={d}
                                  type="button"
                                  aria-label={
                                    (d < 0 ? "Decrease " : "Increase ") + k
                                  }
                                  disabled={
                                    d < 0 ? +data[k] <= min : +data[k] >= 100
                                  }
                                  onClick={() => {
                                    change();
                                    update({
                                      ...data,
                                      [k]: String(
                                        Math.max(
                                          min,
                                          Math.min(100, +data[k] + d),
                                        ),
                                      ),
                                    });
                                  }}
                                >
                                  {d < 0 ? (
                                    <Minus size={16} />
                                  ) : (
                                    <Plus size={16} />
                                  )}
                                </button>
                              ))}
                              <input
                                id={"num" + k}
                                required
                                type="number"
                                min={min}
                                max={100}
                                {...field(k)}
                              />
                            </div>
                          </div>
                        );
                      })}
                      <label className="full">
                        Pickup location
                        <input
                          {...field("Pickup location")}
                          maxLength={150}
                          required
                          placeholder="City, hotel, station or airport"
                        />
                      </label>
                    </div>
                  )}
                  {step === 2 && (
                    <div className="trip-grid">
                      {(Object.keys(choices) as (keyof typeof choices)[]).map(
                        (k) => (
                          <label
                            key={k}
                            className={k === "Budget range" ? "full" : ""}
                          >
                            {k === "Budget range"
                              ? "Budget range for the whole group"
                              : k}
                            <select {...field(k)}>
                              {choices[k].map((v) => (
                                <option key={v}>{v}</option>
                              ))}
                            </select>
                          </label>
                        ),
                      )}
                      <label className="full">
                        Additional requirements (optional)
                        <textarea
                          {...field("Additional requirements")}
                          maxLength={450}
                          rows={3}
                          placeholder="Special occasions, accessibility needs or stops to include"
                        />
                      </label>
                    </div>
                  )}
                  {step === 3 && (
                    <>
                      <div className="trip-review">
                        {summary.map((s, i) => (
                          <div key={i}>
                            <div>
                              <strong>
                                {i === 0 ? tour || "Custom trip" : steps[i]}
                              </strong>
                              <p>{s}</p>
                            </div>
                            <button
                              disabled={busy}
                              type="button"
                              aria-label={"Edit " + steps[i]}
                              onClick={() => move(i)}
                            >
                              Edit
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="trip-grid">
                        <label>
                          Name
                          <input
                            required
                            autoComplete="name"
                            maxLength={90}
                            disabled={busy}
                            {...field("Name")}
                          />
                        </label>
                        <label>
                          Phone
                          <input
                            type="tel"
                            required
                            autoComplete="tel"
                            maxLength={24}
                            disabled={busy}
                            {...field("Phone")}
                          />
                        </label>
                      </div>
                      <small>
                        Submitting stores your enquiry on this website. You can
                        then share a copy via WhatsApp.
                      </small>
                    </>
                  )}
                </>
              )}
            </div>
            {error && <p role="alert">{error}</p>}
            {draft && (
              <div className="trip-share">
                <a
                  className="pill"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={draft}
                >
                  <MessageCircle size={18} />
                  {phone ? "Request quote on WhatsApp" : "Share via WhatsApp"}
                </a>
                <small>
                  {phone
                    ? "Review the draft in WhatsApp before sending."
                    : "Choose a recipient in WhatsApp. The agency number hasn’t been configured."}
                </small>
              </div>
            )}
            <div className="trip-nav">
              {saved ? (
                <button
                  type="button"
                  onClick={() => {
                    update(defaults);
                    changeTour("");
                    move(0);
                  }}
                >
                  Plan another trip
                </button>
              ) : (
                <>
                  {step > 0 && (
                    <button
                      disabled={busy}
                      type="button"
                      onClick={() => move(step - 1)}
                    >
                      <ArrowLeft size={17} />
                      Back
                    </button>
                  )}
                  <button className="pill" type="submit" disabled={busy}>
                    {busy
                      ? "Saving…"
                      : step === 3
                        ? "Get Customized Quote"
                        : "Continue"}
                    <ArrowRight size={17} />
                  </button>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
