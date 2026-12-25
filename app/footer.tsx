import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { guidePlaces as places, phone, site, business } from "./data";
import { sightGroups, stays, properties, services } from "./travel-menu";
import { audiences } from "./travel";
import { Logo } from "./logo";
import { groups, more } from "./package-menu";
import "./footer.css";

const { email, address } = business;
const message =
  "Hello Araku Tours & Travels! Could you help me plan a trip in Andhra Pradesh?";
const shareText =
  "Explore Vizag, Araku Valley, Lambasingi, Vanjangi and Maredumilli with Araku Tours & Travels.";
const publicSite = /^https:\/\//.test(site) ? site : "";
const profiles = [
  ["Instagram", business.instagram],
  ["Facebook", process.env.NEXT_PUBLIC_FACEBOOK],
  ["YouTube", process.env.NEXT_PUBLIC_YOUTUBE],
  ["X", process.env.NEXT_PUBLIC_X],
].filter(([, url]) => url?.startsWith("https://"));
const shares = [
  [
    "WhatsApp",
    "https://wa.me/?text=" + encodeURIComponent(shareText + " " + publicSite),
  ],
  [
    "X",
    "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(shareText + " " + publicSite),
  ],
  ...(publicSite
    ? [
        [
          "Facebook",
          "https://www.facebook.com/sharer/sharer.php?u=" +
            encodeURIComponent(publicSite),
        ],
      ]
    : []),
];
function Network({ name }: { name: string }) {
  return (
    <svg
      width="20"
      height="20"
      aria-hidden
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      {name === "WhatsApp" && (
        <>
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            d="M3.5 17A9.7 9.7 0 1 1 7 20.5L2 22Z"
          />
          <path d="M7 7q2-2 3 1l.7 1.8-1.4 1.6q1.5 3 4.5 3.6l1.7-1.6 2.9 1.6q0 3.8-4.7 2.3Q7 14 6.7 9Z" />
        </>
      )}
      {name === "Instagram" && (
        <>
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="12"
            cy="12"
            r="4.5"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="18" cy="6" r="1.3" />
        </>
      )}
      {name === "Facebook" && (
        <path d="M14 22v-9h3l.5-3H14V8q0-2 2-2h2V2h-3q-5 0-5 5v3H7v3h3v9Z" />
      )}
      {name === "X" && (
        <path
          d="M3 3h5l13 18h-5ZM3 21l7.7-9M13.5 10 20 3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        />
      )}
      {name === "YouTube" && (
        <path
          fillRule="evenodd"
          d="M1 12Q1 5 4 5Q12 4 20 5Q23 5 23 12T20 19Q12 20 4 19Q1 19 1 12ZM10 8v8l6-4Z"
        />
      )}
    </svg>
  );
}
function Horizon() {
  return (
    <svg
      className="horizon"
      viewBox="0 0 1440 155"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
    >
      <defs>
        <radialGradient id="evening">
          <stop stopColor="#ffba57" stopOpacity=".45" />
          <stop offset="1" stopColor="#ffba57" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="dusk">
        <ellipse cx="1020" cy="106" rx="220" ry="108" fill="url(#evening)" />
        <circle cx="1020" cy="94" r="41" fill="#ffca79" />
      </g>
      <path
        className="flock"
        d="M875 54q8-2 11 5 2-7 12-8m19-18q5 0 8 5 2-5 8-6m-3 37q5 0 7 4 2-4 7-5"
        fill="none"
        stroke="#fed193"
        strokeWidth="1.8"
      />
      <path
        fill="#37675b"
        d="M0 74 110 92 260 55 327 71 417 37 540 91 620 64 740 91 826 78 941 105 1088 87 1189 46 1324 90 1440 43V155H0Z"
      />
      <path
        fill="#225045"
        d="M0 40 97 57 205 102 310 72 420 113 572 91 698 114 829 95 970 115 1110 104 1240 72 1360 94 1440 82V155H0Z"
      />
      <path
        fill="#12372f"
        d="M0 87Q110 71 215 113T441 119Q550 91 739 127T1115 117Q1255 83 1440 98V155H0Z"
      />
      <path
        fill="#081f1d"
        d="M0 100Q170 124 335 128T691 142Q879 153 1092 134T1440 81V156H0Z"
      />
    </svg>
  );
}
export function Footer() {
  return (
    <footer id="footer" className="agency">
      <div className="foot-columns">
        <div className="foot-brand">
          <Logo />
          <p>
            Explore the coast and hills of Andhra Pradesh, from Vizag to
            Maredumilli.
          </p>
          <div className="socials">
            {profiles.map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={"Visit us on " + name}
              >
                <Network name={name!} />
              </a>
            ))}
            {phone && (
              <a
                aria-label="Chat on WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  "https://wa.me/" +
                  phone +
                  "?text=" +
                  encodeURIComponent(message)
                }
              >
                <Network name="WhatsApp" />
              </a>
            )}
          </div>
          <div className="socials foot-share">
            <span>Share via</span>
            {shares.map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={"Share on " + name}
              >
                <Network name={name} />
              </a>
            ))}
          </div>
          <div className="foot-links foot-agency">
            <a href="/">Home</a>
            <a href="/about-us">About Us</a>
            <a href="/gallery">Gallery</a>
            <a href="/contact-us">Contact Us</a>
            <a href="/travel-desk">Travel desk</a>
            <a href="/faqs">FAQs</a>
            <a href="/testimonials">Traveller feedback</a>
          </div>
        </div>
        <div className="foot-links">
          <h3>
            <a href="/destinations">Destinations</a>
          </h3>
          {places.map((p) => (
            <a key={p.slug} href={"/" + p.slug}>
              {p.name}
            </a>
          ))}
          <a href="/places-to-visit">
            All places to visit <ArrowUpRight size={14} />
          </a>
          <a href="/#map">
            Explore map <ArrowUpRight size={14} />
          </a>
          <a href="/#plan">Build your own trip</a>
        </div>
        <div className="foot-links">
          <h3>Tour packages</h3>
          <a href="/tour-packages">All tour packages</a>
          {groups.map((g) => (
            <a key={g.slug} href={"/" + g.slug}>
              {g.name} Tour Packages
            </a>
          ))}
        </div>
        <div className="foot-links">
          <h3>Get in touch</h3>
          <span>{business.hours}</span>
          <span>
            <MapPin size={17} />
            {address || "Tour region · Andhra Pradesh, India"}
          </span>
          {phone && (
            <a href={"tel:+" + phone}>
              <Phone size={16} />+{phone}
            </a>
          )}
          <a href={"tel:+" + business.alternate}>
            <Phone size={16} />+{business.alternate}
          </a>
          {email && (
            <a href={"mailto:" + email}>
              <Mail size={16} />
              {email}
            </a>
          )}
          <a href={"mailto:" + business.otherEmail}>
            <Mail size={16} />
            {business.otherEmail}
          </a>
          <a href="/contact.vcf" download="Araku-Tours.vcf">
            Save contact card ↓
          </a>
          <a href="/contact-us#enquiry">
            Send a trip enquiry <ArrowUpRight size={15} />
          </a>
          <a
            className="foot-chat"
            target="_blank"
            rel="noopener noreferrer"
            href={
              "https://wa.me/" + phone + "?text=" + encodeURIComponent(message)
            }
          >
            <Network name="WhatsApp" />
            {phone ? "Chat on WhatsApp" : "Share via WhatsApp"}
          </a>
          {!phone && <small>Choose a recipient in WhatsApp.</small>}
        </div>
      </div>
      <div className="foot-columns foot-planning">
        <div className="foot-links">
          <h3>
            <a href="/services">
              Services <ArrowUpRight size={14} aria-hidden />
            </a>
          </h3>
          {services.map((s) => (
            <a key={s.slug} href={"/" + s.slug}>
              {s.title}
            </a>
          ))}
        </div>
        <div className="foot-links">
          <h3>
            <a href="/hotel-booking">
              Hotel Bookings <ArrowUpRight size={14} aria-hidden />
            </a>
          </h3>
          {stays.map((p) => (
            <a key={p.slug} href={"/" + p.slug}>
              {p.title}
            </a>
          ))}
        </div>
        <div className="foot-links">
          <h3>Featured stays in Araku</h3>
          {properties.map((p) => (
            <a key={p.slug} href={"/" + p.slug}>
              {p.title}
            </a>
          ))}
        </div>
        <div className="foot-links foot-groups">
          <h3>
            <a href="/trips-by-group">
              Trips by Group <ArrowUpRight size={14} aria-hidden />
            </a>
          </h3>
          {audiences.map((p) => (
            <a key={p.slug} href={"/" + p.slug}>
              {p.title} <ArrowUpRight size={14} aria-hidden />
            </a>
          ))}
        </div>
      </div>
      <details className="foot-directory">
        <summary>Places to Visit</summary>
        <div className="foot-sights">
          {sightGroups.map(({ title, links }) => (
            <div className="foot-links" key={title}>
              <h3>{title}</h3>
              {links.map((p) => (
                <a key={p.slug} href={"/" + p.slug}>
                  {p.title}
                </a>
              ))}
            </div>
          ))}
        </div>
      </details>
      <details className="foot-directory">
        <summary>Individual itineraries &amp; custom trips</summary>
        <div>
          {[...groups, { slug: "more", name: "More trips", trips: more }].map(
            (g) => (
              <div className="foot-links" key={g.slug}>
                <h3>{g.name}</h3>
                {g.trips.map((t) => (
                  <a key={t.slug} href={"/" + t.slug}>
                    {t.name}
                  </a>
                ))}
              </div>
            ),
          )}
        </div>
      </details>
      <Horizon />
      <div className="foot-base">
        <span>© {new Date().getFullYear()} Araku Tours &amp; Travels</span>
        <a href="/policies#privacy">Privacy policy</a>
        <a href="/policies#terms">Terms &amp; conditions</a>
        <a href="/policies#cancellation">Cancellation policy</a>
        <a href="#top" aria-label="Back to top" className="to-top">
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
