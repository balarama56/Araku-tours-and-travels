import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Gallery } from "../planner";
import { galleryPhotos } from "../gallery-photos";
import { site } from "../data";
import { quote } from "../vizag-offers";
import "../[slug]/vizag-packages.css";
import "../[slug]/vizag-guide.css";
import "./page.css";

const title =
  "Andhra Pradesh Travel Gallery | Vizag, Araku & the Eastern Ghats";
const description =
  "Browse photos of Vizag beaches, Araku Valley, Lambasingi mist, Maredumilli waterfalls and Vanjangi sunrise. Filter by destination and open full-screen views.";
const social = { title, description, images: ["/9.webp"] };
export const metadata = {
  title,
  description,
  alternates: { canonical: "/gallery" },
  openGraph: { ...social, url: "/gallery", type: "website" },
  twitter: { ...social, card: "summary_large_image" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: title,
  description,
  url: site + "/gallery",
  image: galleryPhotos.map((p) => ({
    "@type": "ImageObject",
    contentUrl: site + p.src,
    thumbnailUrl: site + p.preview,
    name: p.label,
    caption: p.alt,
    creditText: p.author,
    license: "https://creativecommons.org/licenses/by-sa/4.0/",
    isBasedOn: "https://commons.wikimedia.org/wiki/File:" + p.file + ".jpg",
    contentLocation: {
      "@type": "Place",
      name: p.name,
      url: site + "/" + p.slug,
    },
  })),
};

export default function GalleryPage() {
  return (
    <main className="vz photo-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="vz-hero">
        <picture>
          <source media="(max-width:740px)" srcSet="/tour-9.webp" />
          <img
            src="/9.webp"
            alt="Clouds drifting between the hills of Vanjangi near Paderu"
            fetchPriority="high"
          />
        </picture>
        <div className="copy">
          <div className="eyebrow">
            <i />
            Andhra Pradesh, India
          </div>
          <h1>Travel Gallery</h1>
          <p>
            Follow the shoreline in Vizag, look across the fields of Araku
            Valley and see the hills of Vanjangi at sunrise. Choose a
            destination or open any photograph for a closer look.
          </p>
          <div className="actions">
            <a className="pill" href="#gallery">
              View photos <ArrowUpRight size={16} />
            </a>
            <a className="pill glass" href="/destinations">
              Destinations
            </a>
          </div>
        </div>
      </section>
      <div className="vg-links">
        <div>
          <a href="/">Home</a> / <span aria-current="page">Gallery</span>
        </div>
        <div>
          <a href="/tour-packages">Tour packages</a>
          <a href="/#plan">Plan my trip</a>
        </div>
      </div>
      <Gallery full />
      <a
        className="vz-whatsapp"
        href={quote("a trip in Andhra Pradesh")}
        aria-label="Chat on WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} />
        <span>Chat on WhatsApp</span>
      </a>
    </main>
  );
}
