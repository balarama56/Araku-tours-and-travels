import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { site, phone } from "./data";
import { topics } from "./faq-topics";
import { FaqBrowser } from "./faq-browser";
import "./[slug]/vizag-packages.css";
import "./[slug]/vizag-guide.css";
import "./destinations/destinations.css";
import "./faq-page.css";

const title = "Travel FAQs | Araku & Vizag Tours, Hotels, Cabs and Bus Hire";
const description =
  "Find answers about Araku and Vizag tours, train pickups, Kakinada cabs, group vehicles, hotel rates, sightseeing, booking changes and refunds.";
const path = "/faqs";
const url = site + path;
const image = "/places/chaparai-waterfalls.webp";
const social = { title, description, images: [image] };
export const faqMetadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...social, url, type: "website" },
  twitter: { ...social, card: "summary_large_image" },
};
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      url,
      name: title,
      description,
      image: site + image,
      mainEntity: topics.flatMap((t) =>
        t.questions.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      ),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: ["Home", "FAQs"].map((name, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: i ? url : site + "/",
      })),
    },
  ],
};
export function FaqPage() {
  return (
    <main className="vz destination-index faq-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="vz-hero">
        <picture>
          <source
            media="(max-width:740px)"
            srcSet="/places/chaparai-waterfalls-small.webp"
          />
          <img
            src={image}
            alt="Water flowing across the rock shelves at Chaparai near Araku"
            fetchPriority="high"
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            Araku Tours &amp; Travels
          </div>
          <h1>Travel FAQs</h1>
          <p>
            Choosing a hill stay, meeting a cab at the station or planning a
            trip for the whole family? Check fares, travel times and booking
            details before you set out.
          </p>
          <div className="actions">
            <a className="pill" href="#answers">
              Find answers <ArrowDown size={16} />
            </a>
            <a className="pill glass" href="/contact-us">
              Ask us <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <div className="vg-links">
        <div>
          <a href="/">Home</a> / <span aria-current="page">FAQs</span>
        </div>
        <div>
          <a href="/services">Services</a>
          <a href="/tour-packages">Tour packages</a>
          <a href="/#plan">Plan my trip</a>
        </div>
      </div>
      <div className="vg">
        <FaqBrowser />
        <section className="vg-split faq-contact">
          <div>
            <div className="eyebrow">
              <i />
              Travel desk
            </div>
            <h2>
              Still have <em>a question?</em>
            </h2>
          </div>
          <div>
            <p>
              Tell us when you’re travelling, how many people are coming and
              where you’d like to start. We can check the route and price for
              your dates.
            </p>
            <div className="actions">
              <a className="pill" href="/contact-us">
                Send an enquiry <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </div>
      <a
        className="vz-whatsapp"
        href={
          "https://wa.me/" +
          phone +
          "?text=" +
          encodeURIComponent("Hello! I have a question about planning a trip.")
        }
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={18} />
        Ask on WhatsApp
      </a>
    </main>
  );
}
