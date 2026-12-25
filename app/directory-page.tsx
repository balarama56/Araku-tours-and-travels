import { ArrowUpRight, MapPin, MessageCircle, Plus } from "lucide-react";
import { site } from "./data";
import { quote } from "./vizag-offers";
import "./[slug]/vizag-packages.css";
import "./[slug]/vizag-guide.css";
import "./destinations/destinations.css";
import "./trips-by-group/groups.css";

type Card = {
  slug: string;
  title: string;
  location: string;
  label: string;
  copy: string;
  cta: string;
  alt: string;
  image: string;
  thumb: string;
};
type DirectoryProps = {
  name: string;
  title: string;
  description: string;
  url: string;
  hero: string;
  alt: string;
  intro: string;
  action: string;
  label: string;
  heading: React.ReactNode;
  cards: Card[];
  questions: string[][];
  advice: string;
  topic: string;
  enquiry: string;
  related: [string, string];
  itemType: "Service" | "WebPage";
};
export function DirectoryPage({
  name,
  title,
  description,
  url,
  hero,
  alt,
  intro,
  action,
  label,
  heading,
  cards,
  questions,
  advice,
  topic,
  enquiry,
  related,
  itemType,
}: DirectoryProps) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        url,
        name: title,
        description,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: cards.length,
          itemListElement: cards.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": itemType,
              "@id": site + "/" + p.slug,
              name: p.title,
              url: site + "/" + p.slug,
              image: site + p.image,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: ["Home", name].map((name, i) => ({
          "@type": "ListItem",
          name,
          position: i + 1,
          item: i ? url : site + "/",
        })),
      },
      {
        "@type": "FAQPage",
        "@id": url + "#questions",
        mainEntity: questions.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  };

  return (
    <main className="vz destination-index group-index">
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
            srcSet={"/booking/sm-" + hero + ".webp"}
          />
          <img
            src={"/booking/" + hero + ".webp"}
            alt={alt}
            fetchPriority="high"
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            Andhra Pradesh
          </div>
          <h1>{name}</h1>
          <p>{intro}</p>
          <div className="actions">
            <a className="pill" href="#guides">
              {action} <ArrowUpRight size={16} />
            </a>
            <a className="pill glass" href="/tour-packages">
              Tour packages
            </a>
          </div>
        </div>
      </section>
      <div className="vg-links">
        <div>
          <a href="/">Home</a> / <span aria-current="page">{name}</span>
        </div>
        <div>
          <a href="#guides">{name}</a>
          <a href="#questions">FAQs</a>
          <a href="/#plan">Plan my trip</a>
        </div>
      </div>
      <div className="vg">
        <section id="guides">
          <div className="eyebrow">
            <i />
            {label}
          </div>
          <h2>{heading}</h2>
          <div className="guide-grid">
            {cards.map((p) => {
              const { slug } = p;

              return (
                <a key={slug} className="guide-tile" href={"/" + slug}>
                  <div className="guide-photo">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={p.thumb}
                      alt={p.alt}
                    />
                    <span>{p.label}</span>
                  </div>
                  <div className="guide-copy">
                    <div className="eyebrow">
                      <MapPin size={14} />
                      {p.location}
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.copy}</p>
                    <strong>
                      {p.cta} <ArrowUpRight size={16} />
                    </strong>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
        <section id="questions" className="vg-split">
          <div>
            <div className="eyebrow">
              <i />
              Before you book
            </div>
            <h2>
              Planning <em>{topic}</em>
            </h2>
            <p>{advice}</p>
            <div className="actions">
              <a className="pill" href="/contact-us">
                Send an enquiry <ArrowUpRight size={16} />
              </a>
            </div>
            <p>
              <a href="/faqs">All FAQs</a> ·{" "}
              <a href="/testimonials">Traveller feedback</a> ·{" "}
              <a href={related[1]}>{related[0]}</a>
            </p>
          </div>
          <div>
            {questions.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>
                  {q}
                  <Plus size={18} aria-hidden />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
      <a
        className="vz-whatsapp"
        href={quote(enquiry)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} />
        Plan on WhatsApp
      </a>
    </main>
  );
}
