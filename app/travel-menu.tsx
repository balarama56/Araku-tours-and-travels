import {
  ArrowUpRight,
  BusFront,
  CarFront,
  Hotel,
  MapPinned,
  Users,
} from "lucide-react";
import { entries, audiences, inventory } from "./travel";
import { groupGuide } from "./group-guides";
import { bookingGuides, mobilePhoto } from "./booking-guides";

export const attractions = entries.filter((e) => e.category === 2);
export const sightGroups = [
  {
    title: "Borra & Ananthagiri",
    slugs: [
      "borra-caves-tour",
      "katiki-waterfalls",
      "coffee-plantation-tour",
      "pets-and-wings-araku-valley",
    ],
  },
  {
    title: "Araku town",
    slugs: ["tribal-museum-araku", "araku-coffee-museum", "padmapuram-gardens"],
  },
  {
    title: "Around the valley",
    slugs: ["araku-pinery", "chaparai-waterfalls"],
  },
  { title: "Vizag coast", slugs: ["kailasagiri", "rk-beach"] },
].map(({ title, slugs }) => ({
  title,
  links: slugs.map((slug) => attractions.find((p) => p.slug === slug)!),
}));
export const stays = entries.filter(
  (e) => e.category === 3 && e.slug.endsWith("-hotels"),
);
export const properties = entries.filter(
  (e) => e.category === 3 && !stays.includes(e) && e.slug !== "hotel-booking",
);
export const services = entries.filter((e) => e.category === 4);

export function HotelMenu() {
  return (
    <>
      <a className="pm-all" href="/hotel-booking">
        <Hotel size={19} aria-hidden />
        Explore all stays
        <ArrowUpRight size={17} aria-hidden />
      </a>
      <div className="pm-grid">
        {stays.map((s) => (
          <a href={"/" + s.slug} key={s.slug}>
            <img
              src={mobilePhoto(bookingGuides[s.slug].photo[0])}
              alt=""
              width="46"
              height="38"
              loading="lazy"
            />
            {s.title}
          </a>
        ))}
      </div>
      <div className="pm-featured">
        <strong>Featured stays in Araku</strong>
        {properties.map((p) => (
          <a key={p.slug} href={"/" + p.slug}>
            <img
              src={mobilePhoto(bookingGuides[p.slug].photo[0])}
              width="40"
              height="36"
              loading="lazy"
              alt=""
              style={{ objectFit: "cover", borderRadius: 8 }}
            />
            {p.title}
            <ArrowUpRight size={15} aria-hidden />
          </a>
        ))}
      </div>
    </>
  );
}
export function ServicesMenu() {
  return (
    <>
      <a className="pm-all" href="/services">
        <MapPinned size={19} aria-hidden />
        All services
        <ArrowUpRight size={17} aria-hidden />
      </a>
      <div className="pm-rides">
        <a href="/travel-desk">
          <MapPinned size={21} aria-hidden />
          <span>
            Travel Desk<small>Plan transport and stays together</small>
          </span>
          <ArrowUpRight size={16} aria-hidden />
        </a>
        {services.map((s) => {
          const bus = s.slug.startsWith("bus-");
          const Icon = bus ? BusFront : CarFront;
          return (
            <a key={s.slug} href={"/" + s.slug}>
              <Icon size={21} aria-hidden />
              <span>
                {s.title}
                <small>
                  {bus
                    ? "Group outings and event transfers"
                    : s.slug.endsWith("vizag")
                      ? "Airport pickups and hill trips"
                      : "Station pickups and city rides"}
                </small>
              </span>
              <ArrowUpRight size={16} aria-hidden />
            </a>
          );
        })}
      </div>
      <div className="pm-help">
        <a href="/faqs">FAQs</a>
        <a href="/testimonials">Traveller feedback</a>
      </div>
    </>
  );
}
export function SightMenu() {
  return (
    <>
      <a className="pm-all" href="/places-to-visit">
        <MapPinned size={19} aria-hidden />
        All places to visit
        <ArrowUpRight size={17} aria-hidden />
      </a>
      <div className="pm-sights">
        {sightGroups.map(({ title, links }) => (
          <div key={title} className="pm-grid">
            <strong>{title}</strong>
            {links.map((p) => (
              <a key={p.slug} href={"/" + p.slug}>
                <img
                  src={"/places/" + p.slug + "-small.webp"}
                  width="46"
                  height="38"
                  alt=""
                  loading="lazy"
                />
                {p.title}
              </a>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
export function GroupMenu() {
  return (
    <div className="pm-groups">
      <a className="pm-all" href="/trips-by-group">
        <Users size={19} aria-hidden />
        All trips by group
        <ArrowUpRight size={17} aria-hidden />
      </a>
      <div className="pm-grid">
        {audiences.map(({ slug, title }) => {
          const guide = groupGuide(slug)!;
          const price = Math.min(...inventory[slug].map((o) => o.price));
          return (
            <a key={slug} href={"/" + slug}>
              <img
                src={"/tour-" + guide.hero + ".webp"}
                alt=""
                width="54"
                height="54"
                loading="lazy"
              />
              <span>
                {title}
                <small>
                  From ₹{price.toLocaleString("en-IN")} / {guide.unit}
                </small>
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
export function AudienceMenu() {
  return (
    <div className="pm-help">
      {audiences.map((p) => (
        <a key={p.slug} href={"/" + p.slug}>
          {p.title.replace(/^Araku | Tour Packages$| Packages$/g, "")}
        </a>
      ))}
    </div>
  );
}
