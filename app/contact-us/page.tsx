import {
  ArrowUpRight,
  Phone,
  Mail,
  Clock,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { business, phone, site } from "../data";
import { EnquiryForm } from "./enquiry";
import "../[slug]/vizag-packages.css";
import "../[slug]/vizag-guide.css";
import "./contact.css";

const title = "Contact Araku Tours & Travels | Visakhapatnam Trip Enquiries";
const description =
  "Contact our Visakhapatnam team by phone, WhatsApp or email for private trips in Andhra Pradesh. Find office hours, directions and our travel enquiry form.";
const social = { title, description, images: ["/4.webp"] };
export const metadata = {
  title,
  description,
  alternates: { canonical: "/contact-us" },
  openGraph: { ...social, url: "/contact-us", type: "website" },
  twitter: { ...social, card: "summary_large_image" },
};
const address = encodeURIComponent(process.env.NEXT_PUBLIC_MAP_QUERY || "Juthada, Visakhapatnam, Andhra Pradesh");
const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" + address;
const chat =
  "https://wa.me/" +
  phone +
  "?text=" +
  encodeURIComponent(
    "Hello Araku Tours & Travels! I’d like help planning a trip in Andhra Pradesh.",
  );
const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: site + "/contact-us",
  name: title,
  description,
  mainEntity: {
    "@type": "TravelAgency",
    "@id": site + "/#agency",
    url: site,
    name: "Araku Tours & Travels",
    address: business.address,
    email: business.email,
    telephone: [phone, business.alternate].filter(Boolean).map((n) => "+" + n),
    ...(process.env.NEXT_PUBLIC_MAP_QUERY ? {hasMap: "https://www.google.com/maps/search/?api=1&query=" + address} : {}),
    image: site + "/4.webp",
    sameAs: [business.instagram],
  },
};
export default function ContactPage() {
  return (
    <main className="vz contact-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="vz-hero">
        <picture>
          <source media="(max-width:740px)" srcSet="/tour-4.webp" />
          <img
            src="/4.webp"
            alt="Visakhapatnam and the Bay of Bengal from Kailasagiri"
            fetchPriority="high"
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            Araku Tours &amp; Travels
          </div>
          <h1>Contact Us</h1>
          <p>
            Planning a trip from Vizag or Rajahmundry? Tell our Visakhapatnam
            team where you’re arriving and how many days you have. We’ll help
            you choose a route, cab and stay.
          </p>
          <div className="actions">
            <a className="pill" href="#enquiry">
              Send an enquiry <ArrowUpRight size={16} />
            </a>
            {phone && (
              <a className="pill glass" href={"tel:+" + phone}>
                Call us
              </a>
            )}
          </div>
        </div>
      </section>
      <div className="vg-links">
        <div>
          <a href="/">Home</a> / <span aria-current="page">Contact Us</span>
        </div>
        <div>
          <a href="#enquiry">Contact details</a>
          <a href="#office">Directions</a>
        </div>
      </div>
      <div className="vg">
        <section id="enquiry" className="vg-split">
          <div className="contact-list">
            <div className="eyebrow">
              <i />
              Visakhapatnam, India
            </div>
            <h2>
              Talk to <em>our team</em>
            </h2>
            <div className="vg-stop">
              <Phone size={19} />
              <div>
                <h3>Call us</h3>
                {[phone, business.alternate].filter(Boolean).map((n) => (
                  <a key={n} href={"tel:+" + n}>
                    +{n.replace(/^(91)(\d{5})(\d{5})$/, "$1 $2 $3")}
                  </a>
                ))}
              </div>
            </div>
            <div className="vg-stop">
              <Mail size={19} />
              <div>
                <h3>Email</h3>
                {[business.email, business.otherEmail].map((email) => (
                  <a key={email} href={"mailto:" + email}>
                    {email}
                  </a>
                ))}
              </div>
            </div>
            <div className="vg-stop">
              <Clock size={19} />
              <div>
                <h3>Office hours</h3>
                <p>{business.hours}</p>
              </div>
            </div>
            <div className="vg-stop">
              <MapPin size={19} />
              <div>
                <h3>Office address</h3>
                <p>{business.address}</p>
                <a href="#office">
                  View map <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
          <EnquiryForm />
        </section>
        <section id="office">
          <div className="eyebrow">
            <i />
            Juthada, Visakhapatnam
          </div>
          <h2>
            Find <em>our office</em>
          </h2>
          <p>{business.address}</p>
          {!process.env.NEXT_PUBLIC_MAP_QUERY && <p>The map shows the Juthada area. Please call or message us for the exact office location before visiting.</p>}
          <div className="actions">
            <a
              className="pill"
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              {process.env.NEXT_PUBLIC_MAP_QUERY ? "Get directions" : "Directions to Juthada"} <ArrowUpRight size={16} />
            </a>
            <a href="/contact.vcf" download="Araku-Tours.vcf">
              Save contact card ↓
            </a>
          </div>
          <iframe
            title="Google Maps view of the office area in Juthada"
            src={"https://www.google.com/maps?output=embed&q=" + address + "&z=15"}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <small>
            Photo by{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Vizag_View_from_Kailasagiri.jpg">
              Av9
            </a>
            , resized under{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/">
              CC BY-SA 4.0
            </a>
            .
          </small>
        </section>
      </div>
      {phone && (
        <a
          className="vz-whatsapp"
          href={chat}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={19} />
          <span>Chat on WhatsApp</span>
        </a>
      )}
    </main>
  );
}
