export const metadata = {
  title: "Travel policies | Araku Tours & Travels",
  description:
    "How trip enquiries, quotes and cancellations work at Araku Tours & Travels.",
  alternates: { canonical: "/policies" },
  openGraph: {
    title: "Travel policies | Araku Tours & Travels",
    url: "/policies",
    images: ["/hero.webp"],
  },
};
export default function Policies() {
  return (
    <main className="policy-page">
      <a href="/">Home</a>
      <h1>Travel policies</h1>
      <section id="privacy">
        <h2>Privacy policy</h2>
        <p>
          The trip planner and contact form save your name, phone number,
          enquiry details and submission time and may forward them by email to
          our team to respond to your request. Please leave payment details and
          identity documents out of your enquiry.
        </p>
        <p>
          WhatsApp and social sharing links open external services. A WhatsApp
          quote draft includes the details you entered. Check the recipient and
          message before sending.
        </p>
      </section>
      <section id="terms">
        <h2>Terms &amp; conditions</h2>
        <p>
          The itineraries are examples. A quote request does not reserve a trip.
          Confirm the travel dates, price, transport, accommodation, entry fees
          and other inclusions with the agency before booking.
        </p>
      </section>
      <section id="cancellation">
        <h2>Cancellation policy</h2>
        <p>
          The agency has not published cancellation deadlines, charges or refund
          terms. Ask for the terms that apply to your trip in writing before
          paying. If you have already booked, use the contact details on your
          booking confirmation.
        </p>
      </section>
      <p>
        <a href="/#plan">Send a trip enquiry</a>
      </p>
    </main>
  );
}
