"use client";
import { useEffect, useRef, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import "./benefits.css";

const benefits = [
  [
    "Explore the region",
    "See how the coast, valleys and forests connect on a 3D map of the Eastern Ghats.",
    "Explore the map",
    "#map",
  ],
  [
    "Choose your stops",
    "Compare day trips and overnight stays, or combine all four destinations in a custom itinerary.",
    "Compare tours",
    "#packages",
  ],
  [
    "Travel together",
    "Tell us who’s coming and request a pickup point, vehicle and stay that suit your group.",
    "Plan a group trip",
    "#plan-weekend-group-tour",
  ],
  [
    "Set your budget",
    "Share a spending range for the whole group and request a quote for your travel dates.",
    "Request a quote",
    "#plan",
  ],
];
function TravelIcon({ i }: { i: number }) {
  const id = "travel-" + i;
  const gold = "url(#" + id + "g)",
    green = "url(#" + id + "v)",
    ivory = "url(#" + id + "i)";
  return (
    <svg className="travel-icon" aria-hidden="true" viewBox="0 0 112 104">
      <defs>
        {[
          ["g", "#fff2bc", "#f5bb57", "#a95813"],
          ["v", "#6fc1a5", "#14745e", "#062f2b"],
          ["i", "#fffef2", "#f6ebcf", "#b6b39a"],
        ].map(([name, a, b, c]) => (
          <linearGradient key={name} id={id + name} x2=".65" y2="1">
            <stop stopColor={a} />
            <stop offset=".53" stopColor={b} />
            <stop offset="1" stopColor={c} />
          </linearGradient>
        ))}
      </defs>
      {i === 0 && (
        <g transform="rotate(22 55 56)">
          <circle
            cx="55"
            cy="12"
            r="9"
            stroke={gold}
            strokeWidth="5"
            fill="none"
          />
          <circle cx="55" cy="59" r="41" fill="#874711" />
          <circle cx="55" cy="55" r="41" fill={gold} stroke="#ffe2a0" />
          <circle
            cx="55"
            cy="55"
            r="34"
            fill={green}
            stroke="#894d22"
            strokeWidth="3"
          />
          {Array.from({ length: 32 }, (_, k) => (
            <path
              key={k}
              transform={"rotate(" + k * 11.25 + " 55 55)"}
              d={"M55 23v" + (k % 4 ? 3 : 7)}
              stroke="#fff3c4"
              strokeWidth={k % 4 ? 1 : 2}
            />
          ))}
          <path d="M55 85 46 55H64Z" fill={ivory} />
          <path d="M55 25 46 55H64Z" fill="#ff955b" />
          <path d="M55 25 64 55 55 85Z" fill="#521600" opacity=".28" />
          <circle cx="55" cy="55" r="5" fill={gold} />
        </g>
      )}
      {i === 1 && (
        <g transform="rotate(-7 56 60)" strokeLinejoin="round">
          <path
            d="M8 42 39 31 70 42 101 31V87L70 98 39 87 8 98Z"
            fill="#99783c"
          />
          <path
            d="M8 39 39 28 70 39 101 28V83L70 94 39 83 8 94Z"
            fill={ivory}
          />
          <path d="M39 28 70 39V94L39 83Z" fill="#928b65" opacity=".32" />
          <path
            d="M8 68 39 51 70 77 101 62V83L70 94 39 83 8 94Z"
            fill={green}
          />
          <path
            d="M18 80Q11 51 40 66T71 54"
            stroke="white"
            strokeWidth="2.5"
            strokeDasharray="4 3"
            fill="none"
          />
          <path
            d="M71 61Q49 37 49 25a22 22 0 1 1 44 0Q93 37 71 61"
            fill={gold}
            stroke="#b47926"
          />
          <circle
            cx="71"
            cy="25"
            r="10"
            fill={green}
            stroke="#ffedb4"
            strokeWidth="2"
          />
        </g>
      )}
      {i === 2 && (
        <g transform="rotate(8 56 55)">
          <path d="M44 38V9H68V38" fill="none" stroke={gold} strokeWidth="6" />
          <rect x="39" y="4" width="34" height="9" rx="4" fill={green} />
          {[32, 78].map((x) => (
            <rect
              key={x}
              x={x}
              y="87"
              width="10"
              height="12"
              rx="4"
              fill="#193b34"
            />
          ))}
          <rect x="22" y="29" width="70" height="64" rx="13" fill="#092f27" />
          <rect
            x="18"
            y="26"
            width="68"
            height="63"
            rx="12"
            fill={green}
            stroke="#5aa489"
          />
          {[30, 43, 56, 69].map((x) => (
            <rect
              key={x}
              x={x}
              y="34"
              width="6"
              height="47"
              rx="3"
              fill={green}
            />
          ))}
          <path d="M52 27 75 51" stroke="#ddac61" strokeWidth="2" />
          <rect
            x="65"
            y="42"
            width="19"
            height="29"
            rx="4"
            fill={gold}
            transform="rotate(-26 74 55)"
          />
          <circle cx="71" cy="48" r="2" fill="#905321" />
        </g>
      )}
      {i === 3 && (
        <g transform="rotate(-9 56 55)">
          <rect x="10" y="25" width="86" height="65" rx="12" fill="#633910" />
          <rect x="14" y="30" width="80" height="27" rx="6" fill={ivory} />
          <rect
            x="23"
            y="21"
            width="66"
            height="36"
            rx="4"
            fill={green}
            transform="rotate(17 56 39)"
          />
          <rect x="9" y="38" width="89" height="56" rx="10" fill={gold} />
          <rect
            x="14"
            y="43"
            width="79"
            height="46"
            rx="7"
            fill="none"
            stroke="#925c20"
            strokeDasharray="3 3"
          />
          <rect x="69" y="54" width="34" height="23" rx="8" fill={green} />
          <circle cx="80" cy="65" r="5" fill={gold} />
          <circle
            cx="78"
            cy="27"
            r="22"
            fill={gold}
            stroke="#c38432"
            strokeWidth="2"
          />
          <circle cx="78" cy="27" r="17" fill="none" stroke="#fff0b9" />
          <path
            d="M70 18H86M70 24H85M74 18C85 18 86 30 72 30L82 38"
            fill="none"
            stroke="#915314"
            strokeWidth="2.7"
          />
        </g>
      )}
    </svg>
  );
}
export function Benefits() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries)
          if (isIntersecting) {
            target.classList.add("arrived");
            observer.unobserve(target);
          }
      },
      { threshold: 0.12 },
    );
    for (const el of root.current!.children) observer.observe(el);
    return () => observer.disconnect();
  }, []);
  function tilt(e: PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType !== "mouse") return;
    const card = e.currentTarget,
      rect = card.getBoundingClientRect();
    card.style.setProperty(
      "--rx",
      (0.5 - (e.clientY - rect.top) / rect.height) * 9 + "deg",
    );
    card.style.setProperty(
      "--ry",
      ((e.clientX - rect.left) / rect.width - 0.5) * 11 + "deg",
    );
  }
  function reset(e: PointerEvent<HTMLAnchorElement>) {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  }
  return (
    <div className="benefits" ref={root}>
      {benefits.map(([title, body, action, href], i) => (
        <div key={title}>
          <a
            className="benefit"
            href={href}
            onPointerMove={tilt}
            onPointerLeave={reset}
            onPointerCancel={reset}
          >
            <TravelIcon i={i} />
            <h3>{title}</h3>
            <p>{body}</p>
            <span>
              {action} <ArrowUpRight size={17} />
            </span>
          </a>
        </div>
      ))}
    </div>
  );
}
