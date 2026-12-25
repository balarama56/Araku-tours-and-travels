"use client";
import { useState } from "react";
import { ArrowUpRight, Plus, Search, X } from "lucide-react";
import { topics } from "./faq-topics";

export function FaqBrowser() {
  const [term, setTerm] = useState("");
  const words = term.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = topics
    .map((topic) => ({
      ...topic,
      questions: topic.questions.filter(([question, answer]) => {
        const text = [topic.title, question, answer].join(" ").toLowerCase();
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((t) => t.questions.length);
  const count = results.reduce((n, t) => n + t.questions.length, 0);
  return (
    <>
      <section id="answers" className="faq-tools">
        <div className="eyebrow">
          <i />
          Frequently asked questions
        </div>
        <h2>
          How can we <em>help?</em>
        </h2>
        <div className="faq-search" role="search">
          <Search size={20} aria-hidden />
          <input
            aria-label="Search travel FAQs"
            placeholder="Search fares, hotels, train pickups…"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
          {term && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setTerm("")}
            >
              <X size={18} />
            </button>
          )}
        </div>
        <div className="faq-shortcuts">
          {results.map((t) => (
            <a key={t.id} href={"#" + t.id}>
              {t.title}
            </a>
          ))}
        </div>
        <p role="status">
          {words.length
            ? count
              ? count + " matching " + (count === 1 ? "question" : "questions")
              : "No matching questions. Try a shorter search or contact our travel desk."
            : ""}
        </p>
      </section>
      {results.map((t) => (
        <section key={t.id} id={t.id} className="vg-split faq-topic">
          <div>
            <img loading="lazy" decoding="async" src={t.image} alt={t.alt} />
            <h2>{t.title}</h2>
            <div className="faq-related">
              {t.links.map(([label, path]) => (
                <a key={path} href={path}>
                  {label} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
          <div>
            {t.questions.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={18} aria-hidden />
                </summary>
                <p>{a}</p>
              </details>
            ))}
            <a className="faq-back" href="#answers">
              Back to topics ↑
            </a>
          </div>
        </section>
      ))}
    </>
  );
}
