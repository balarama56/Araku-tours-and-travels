"use client";
import { useEffect, useRef } from "react";
import { ArrowUpRight, Phone, MessageCircle } from "lucide-react";
import { phone } from "./data";
import "./booking.css";

export function Booking() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current!;
    let gone = false,
      dispose: (() => void) | undefined;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        import("./sunset").then((m) => {
          if (!gone) dispose = m.mountSunset(element);
        });
      },
      { rootMargin: "500px" },
    );
    near.observe(element);
    return () => {
      gone = true;
      near.disconnect();
      dispose?.();
    };
  }, []);
  return (
    <section id="contact" className="block sunset">
      <canvas aria-hidden ref={canvas} />
      <div className="sunset-copy">
        <h2>
          Your Next Adventure
          <br />
          <em>Starts Here.</em>
        </h2>
        <p>
          From the beaches of Vizag to the forests of Maredumilli, discover a
          journey worth remembering.
        </p>
        <div className="actions">
          <a className="pill" href="#plan">
            Book Your Trip <ArrowUpRight size={19} />
          </a>
          <a
            className="pill chat"
            target="_blank"
            rel="noopener noreferrer"
            href={
              "https://wa.me/" +
              phone +
              "?text=" +
              encodeURIComponent(
                "Hello Araku Tours & Travels! I’d like to plan a trip. Could you share your packages and availability?",
              )
            }
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
          {phone ? (
            <a className="pill glass" href={"tel:+" + phone}>
              <Phone size={17} />
              Call Us Now
            </a>
          ) : (
            <button
              className="pill glass"
              disabled
              aria-describedby="contact-note"
            >
              <Phone size={17} />
              Call Us Now
            </button>
          )}
        </div>
        {!phone && (
          <small id="contact-note">
            Phone number pending. Choose a recipient when sharing on WhatsApp.
          </small>
        )}
      </div>
    </section>
  );
}
