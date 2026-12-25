import {ArrowDown, ArrowUpRight, MessageCircle} from "lucide-react";
import {phone} from "./data";
import {Reviews} from "./reviews";
import "./[slug]/vizag-packages.css";
import "./[slug]/vizag-guide.css";
import "./destinations/destinations.css";
import "./testimonials.css";

const title="Traveller Feedback | Araku Tours & Travels";
const description="Share feedback about your Vizag, Araku, Lambasingi, Maredumilli or Vanjangi trip with our travel desk.";
const path="/testimonials";
const social={title,description,images:["/8.webp"]};
export const testimonialsMetadata={title,description,alternates:{canonical:path},openGraph:{...social,url:path,type:"website"},twitter:{...social,card:"summary_large_image"}};
const feedback="https://wa.me/"+phone+"?text="+encodeURIComponent("Hello! I’d like to share feedback about my trip.\nDestination and month: \nMy experience: ");
export function TestimonialsPage(){
return <main className="vz destination-index testimonials">
<section className="vz-hero">
<picture><source media="(max-width:740px)" srcSet="/tour-8.webp"/><img src="/8.webp" alt="Travellers watching the sunrise above the clouds on Vanjangi Hill" fetchPriority="high"/></picture>
<div className="copy"><div className="eyebrow"><i/>Araku Tours &amp; Travels</div><h1>Traveller feedback</h1>
<p>From a morning above the clouds in Vanjangi to a walk along Vizag’s Beach Road, what stayed with you after the trip?</p>
<div className="actions"><a href="#reviews" className="pill">Reviews <ArrowDown size={16}/></a><a className="pill glass" href="#feedback">Share feedback <ArrowUpRight size={16}/></a></div></div></section>
<div className="vg-links"><div><a href="/">Home</a> / <span aria-current="page">Testimonials</span></div><div><a href="/destinations">Destinations</a><a href="/gallery">Gallery</a><a href="/faqs">FAQs</a></div></div>
<div className="vg">
<Reviews directory/>
<section id="feedback" className="vg-split"><div><div className="eyebrow"><i/>After your trip</div><h2>Tell us <em>how it went</em></h2></div>
<div><p>Include your destination and travel month. Tell us which stop you enjoyed, how the pickup or hotel worked out, and what you’d change. Please leave out booking references and identity documents.</p>
<p>Your message goes to our travel desk. Sending feedback here doesn’t publish it on this page.</p>
<div className="actions"><a href={feedback} className="pill">Share on WhatsApp <MessageCircle size={16}/></a><a href="/contact-us">Contact us ↗</a></div></div>
</section></div>
<a className="vz-whatsapp" href={feedback} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> Send feedback</a>
</main>
}
