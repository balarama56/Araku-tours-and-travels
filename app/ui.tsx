"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Mouse,
  MapPin,
  Compass,
} from "lucide-react";
import { Logo } from "./logo";
import { guidePlaces, places, phone } from "./data";

export function DestinationMenu() {
  return (
    <>
      <a className="pm-all" href="/destinations">
        <Compass size={19} aria-hidden />
        All destinations <ArrowUpRight size={17} aria-hidden />
      </a>
      <div className="pm-grid">
        {guidePlaces.map(({ slug, name, photo }) => (
          <a key={slug} href={"/" + slug}>
            <img
              src={"/tour-" + photo + ".webp"}
              alt=""
              width="46"
              height="38"
              loading="lazy"
            />
            {name}
          </a>
        ))}
        <a className="pm-plan" href="/#map">
          Explore map <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
    </>
  );
}

const menus = {
  packages: ["Tour Packages", "package-menu"],
  groups: ["Trips by Group", "group-menu"],
  services: ["Services", "services-menu"],
  destinations: ["Destinations", "destination-menu"],
  places: ["Places to Visit", "places-menu"],
  hotels: ["Hotel Bookings", "hotel-menu"],
} as const;
type MenuKey = keyof typeof menus;
export function Header({
  panels,
}: {
  panels: Record<MenuKey, React.ReactNode>;
}) {
  const [dark, set] = useState(false),
    [menu, toggle] = useState(false),
    [drop, show] = useState<MenuKey | null>(null);
  const header = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLButtonElement>(null);
  function close() {
    toggle(false);
    show(null);
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    const screen = matchMedia("(max-width:1200px)");
    screen.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      screen.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  useEffect(() => {
    function update() {
      set(scrollY > 50);
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <>
      <header
        ref={header}
        className={dark || menu ? "dark" : ""}
        onFocus={(e) => {
          if (!(e.target as Element).closest(".nav-group")) show(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            if (drop) {
              header.current
                ?.querySelector<HTMLButtonElement>(
                  'nav button[aria-expanded="true"]',
                )
                ?.focus();
              show(null);
            } else if (menu) {
              close();
              mobile.current?.focus();
            }
          }
        }}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) {
            close();
          }
        }}
      >
        <Logo />
        <nav id="main-nav" aria-label="Main" className={menu ? "open" : ""}>
          <a href="/#home">Home</a>
          {(Object.keys(menus) as MenuKey[]).map((key) => {
            const [label, id] = menus[key];
            const expanded = drop === key;
            return (
              <div className="nav-group" key={key}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={id}
                  onFocus={() => {
                    // Keep the mobile accordion in place until the tap completes.
                    if (!menu && !expanded) show(null);
                  }}
                  onClick={() => show(expanded ? null : key)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      show(key);
                      requestAnimationFrame(() =>
                        header.current
                          ?.querySelector<HTMLAnchorElement>("#" + id + " a")
                          ?.focus(),
                      );
                    }
                  }}
                >
                  {label}
                  <ChevronDown size={14} aria-hidden />
                </button>
                <div className="nav-panel" id={id} hidden={!expanded}>
                  {expanded && panels[key]}
                </div>
              </div>
            );
          })}
          <a href="/about-us">About Us</a>
          <a href="/gallery">Gallery</a>
          <a href="/contact-us">Contact Us</a>
        </nav>
        <a className="pill white" href="/#plan">
          Book Your Trip <ArrowUpRight size={18} />
        </a>
        <button
          ref={mobile}
          className="mobile"
          aria-label="Toggle menu"
          aria-controls="main-nav"
          aria-expanded={menu}
          onClick={() => {
            show(null);
            toggle(!menu);
            if (!menu)
              requestAnimationFrame(() =>
                header.current
                  ?.querySelector<HTMLAnchorElement>("nav a")
                  ?.focus({ preventScroll: true }),
              );
          }}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <a
        className="wa"
        aria-label="WhatsApp enquiry"
        href={phone ? "https://wa.me/" + phone : "/#plan"}
      >
        <svg width="30" viewBox="0 0 32 32" fill="white">
          <path
            fill="none"
            stroke="white"
            strokeWidth="2"
            d="M5 23A13 13 0 1 1 10 28L3 30Z"
          />
          <path d="M10 9q2-2 3 1l1 3-2 2q2 4 6 5l2-2 4 2q0 5-6 3Q9 19 9 12Z" />
        </svg>
      </a>
    </>
  );
}
export function Journey() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = root.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let generation = 0,
      cleanup: (() => void) | undefined;
    function sync() {
      const id = ++generation;
      cleanup?.();
      cleanup = undefined;
      if (!motion.matches) return;
      const hero = host.querySelector("img")!;
      const phone = matchMedia(
        "(pointer: coarse), (max-width: 740px), (max-height: 539px)",
      ).matches;
      const painted = phone
        ? hero
            .decode()
            .catch(() => {})
            .then(
              () =>
                new Promise<void>((resolve) =>
                  requestAnimationFrame(() => {
                    if ("requestIdleCallback" in window)
                      window.requestIdleCallback(() => resolve(), {
                        timeout: 500,
                      });
                    else setTimeout(resolve, 0);
                  }),
                ),
            )
        : Promise.resolve();
      painted
        .then(async () => {
          if (id !== generation) return;
          const m = await import("./scene");
          if (id !== generation) return;
          cleanup = m.mount(host);
          host.classList.toggle("still", !cleanup);
        })
        .catch(() => {
          if (id === generation) host.classList.add("still");
        });
    }
    sync();
    motion.addEventListener("change", sync);
    return () => {
      generation++;
      motion.removeEventListener("change", sync);
      cleanup?.();
    };
  }, []);
  return (
    <div ref={root} id="home">
      <div className="stage">
        <div className="journey-window">
          <picture>
            <source media="(max-width:740px)" srcSet="/hero-small.webp" />
            <img
              alt=""
              src="/hero.webp"
              fetchPriority="high"
              width="1672"
              height="941"
            />
          </picture>
          <canvas aria-hidden />
        </div>
        <div className="journey-frame" aria-hidden="true">
          <span>✦</span>
        </div>
      </div>
      <section className="hero">
        <div className="copy">
          <div className="eyebrow">
            <i />
            Andhra Pradesh, India
          </div>
          <h1>
            From the coast
            <br />
            <em>to the clouds.</em>
          </h1>
          <p>
            Follow Vizag’s shoreline to the coffee hills of Araku and the misty
            forests of the Eastern Ghats.
          </p>
          <div className="actions">
            <a className="pill" href="/tour-packages">
              Explore Tour Packages <ArrowRight size={19} />
            </a>
            <a href="#plan" className="pill glass">
              <Compass size={19} />
              Plan My Trip
            </a>
          </div>
        </div>
        <a className="marker" href="#vizag">
          <MapPin size={16} />
          Vizag
        </a>
        <div className="rail">
          {places.map((p, i) => (
            <a key={p.slug} href={"#" + p.slug}>
              <img alt="" src={"/thumb-" + (i ? p.photo : "coast") + ".webp"} />
              <span>
                <small>0{i + 1}</small>
                {p.name}
              </span>
            </a>
          ))}
          <a className="scroll" href="#vizag">
            <Mouse size={23} strokeWidth={1.3} />
            Scroll to explore
          </a>
        </div>
      </section>
      {places.map((p, i) => (
        <section
          key={p.slug}
          id={p.slug}
          className="chapter"
          style={
            {
              "--poster":
                "url(/" + (i === 1 ? "0" : "preview-" + p.photo) + ".webp)",
            } as React.CSSProperties
          }
        >
          <div>
            <div className="eyebrow">
              0{i + 1} / 04 <i />
              {p.name}
            </div>
            <h2>{p.title}</h2>
            <p>{p.spots}</p>
            <a className="pill" href={"/" + p.slug}>
              Explore {i === 1 ? "Araku" : p.name} Packages{" "}
              <ArrowRight size={18} />
            </a>
          </div>
        </section>
      ))}
    </div>
  );
}
