"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CircleUserRound,
  Pause,
  Play,
  Star,
} from "lucide-react";
import { places, guidePlaces } from "./data";
import "./reviews.css";

type Testimonial = {
  destination: string;
  name: string;
  portrait?: string;
  stars: 1 | 2 | 3 | 4 | 5;
  quote: string;
};

// Add only approved feedback here. Empty slots never show invented ratings.
const published: Testimonial[] = [];
const destinationSlides = guidePlaces.map((place) => ({
  place,
  review: published.find((item) => item.destination === place.slug),
}));

const homeSlides = destinationSlides.filter(({place})=>places.some(p=>p.slug===place.slug));
const prompts: Record<string,string> = {
  vizag:"How did the timing work out between Kailasagiri and the Beach Road museums?",
  araku:"What would you tell another traveller about the cave walk or your stay in Araku?",
  lambasingi:"How easy was it to get from your cottage to the sunrise pickup?",
  maredumilli:"Which part of the forest drive would you make more time for?",
  vanjangi:"What helped you prepare for the early start and the walk to the viewpoint?",
};
export function Reviews({directory=false}:{directory?:boolean}) {
  const slides=directory?destinationSlides:homeSlides;
  const [active, set] = useState(0),
    [playing, play] = useState(false),
    [hover, hold] = useState(false),
    [visible, show] = useState(false);
  const root = useRef<HTMLElement>(null),
    touch = useRef<[number, number] | null>(null);
  const count = slides.length;
  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => play(!pref.matches);
    motion();
    pref.addEventListener("change", motion);
    const observer = new IntersectionObserver(
      ([entry]) => show(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(root.current!);
    return () => {
      observer.disconnect();
      pref.removeEventListener("change", motion);
    };
  }, []);
  const running = playing && visible && !hover;
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      if (!document.hidden) set((n) => (n + 1) % count);
    }, 6500);
    return () => clearInterval(timer);
  }, [running, count]);
  function select(n: number) {
    play(false);
    set((n + count) % count);
  }
  return (
    <section
      className="block"
      id="reviews"
      ref={root}
      aria-roledescription="carousel"
      aria-labelledby="reviews-title"
      onFocus={(e) => {
        if (
          !e.currentTarget.contains(e.relatedTarget) &&
          e.target.matches(":focus-visible")
        )
          play(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          select(active + (e.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div className="eyebrow">{directory?"Traveller feedback":"Araku Tours & Travels"}</div>
      <h2 id="reviews-title">{directory?<>Reviews by <em>destination</em></>:"Customer reviews"}</h2>
      {directory && <div className="review-places" role="group" aria-label="Choose a destination">{slides.map(({place},i)=>
        <button key={place.slug} type="button" aria-pressed={i===active} onClick={()=>select(i)}>{place.name}</button>
      )}</div>}
      <div
        className="review-stage"
        onPointerEnter={(event) => hold(event.pointerType === "mouse")}
        onPointerLeave={() => hold(false)}
        onTouchStart={(e) => {
          touch.current =
            e.touches.length === 1
              ? [e.touches[0].clientX, e.touches[0].clientY]
              : null;
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current[0],
            dy = e.changedTouches[0].clientY - touch.current[1];
          if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.4))
            select(active + (dx < 0 ? 1 : -1));
          touch.current = null;
        }}
      >
        {slides.map(({ place, review }, i) => {
          const offset = (i - active + count) % count;
          return (
            <article
              className="review-card"
              key={place.slug}
              data-position={offset===count-1?3:Math.min(offset,2)}
              aria-hidden={i !== active}
              aria-label={place.name}
            >
              <div className="review-landscape">
                <img
                  src={"/tour-" + place.photo + ".webp"}
                  alt=""
                  loading="lazy"
                />
                <span>{place.name}</span>
              </div>
              <div className="review-body">
                <div className="portrait">
                  {review?.portrait ? (
                    <img src={review.portrait} alt={review.name} />
                  ) : (
                    <CircleUserRound
                      aria-label="Customer photo placeholder"
                      size={47}
                      strokeWidth={1.2}
                    />
                  )}
                </div>
                <div
                  className="stars"
                  role="img"
                  aria-label={
                    review ? review.stars + " out of 5 stars" : "No rating yet"
                  }
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      size={20}
                      strokeWidth={1.6}
                      fill={
                        review && n <= review.stars ? "currentColor" : "none"
                      }
                    />
                  ))}
                </div>
                {review ? (
                  <>
                    <blockquote>{review.quote}</blockquote>
                    <strong>{review.name}</strong>
                  </>
                ) : directory ? (
                  <div className="review-prompt" data-nosnippet="">
                    <small>Review placeholder</small>
                    <p>{prompts[place.slug]}</p>
                  </div>
                ) : (
                  <>
                    <p>
                      Feedback from visitors to {place.name} will appear here.
                    </p>
                    <small>Review placeholder</small>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <div className="review-controls">
        <button
          type="button"
          aria-label="Previous review"
          onClick={() => select(active - 1)}
        >
          <ArrowLeft size={19} />
        </button>
        <div className="review-dots">
          {slides.map(({ place }, i) => (
            <button
              type="button"
              key={place.slug}
              aria-label={"Show " + place.name + " review"}
              aria-pressed={active === i}
              onClick={() => select(i)}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next review"
          onClick={() => select(active + 1)}
        >
          <ArrowRight size={19} />
        </button>
        <button
          type="button"
          aria-label={playing ? "Pause carousel" : "Play carousel"}
          onClick={() => play(!playing)}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
      <div
        className="review-announcement"
        aria-live={running ? "off" : "polite"}
      >
        {active + 1} of {count}. {slides[active].place.name}.{" "}
        {slides[active].review?.quote ?? "Review placeholder"}
      </div>
    </section>
  );
}
