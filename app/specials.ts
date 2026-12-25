// Alternative itineraries with their own departure times and inclusions.
export const specials = [
  {
    slug: "1-day-araku-adventure",
    name: "1 Day Araku Adventure",
    price: 6000,
    image: 0,
    stay: "Same-day return",
    best: "2–15 guests • 5 am departure from Vizag railway station",
    detail:
      "A guided day in coffee country with a village visit and a late return to the coast.",
    days: [
      [
        "Borra Caves and coffee country",
        "Stop for breakfast before Pets and Wings and Borra Caves. Visit the Coffee Museum, break for lunch and join a village visit with your guide. Pause at a valley lookout before the evening drive to Vizag, arriving around 9 pm.",
      ],
    ],
    includes:
      "Air-conditioned transport, guide, admission tickets, breakfast, lunch, coffee tasting and drinking water.",
    extra: "Personal purchases, tips and travel insurance.",
  },
  {
    slug: "2-days-valley-escape",
    name: "2 Days Valley Escape",
    price: 9000,
    image: 5,
    stay: "1 resort night in Araku",
    best: "2–10 guests • 6 am departure from Vizag railway station",
    detail:
      "Stay overnight for a coffee estate walk, a sunset viewpoint and a morning on a waterfall trail.",
    days: [
      [
        "From the caves to the resort",
        "Start at Pets and Wings and explore Borra Caves. Have lunch at the resort, walk through the coffee estate and visit a lookout before dinner and an evening campfire.",
      ],
      [
        "A morning on the trail",
        "Watch the sunrise before breakfast. Take the waterfall trail if open, then visit a village with your guide. Leave after lunch for a return to Vizag around 7 pm.",
      ],
    ],
    includes:
      "Air-conditioned transport, resort room, all meals, guide, admission, trekking gear and a campfire subject to local conditions.",
    extra: "Drinks containing alcohol, tips, personal spending and insurance.",
  },
  {
    slug: "family-weekend-tour",
    name: "Family Weekend Tour",
    price: 18000,
    image: 0,
    stay: "2 nights at a resort",
    best: "4–20 guests • 8 am departure from Vizag railway station",
    detail:
      "A three-day family break with short walks, a cave visit and time for children to play at the resort.",
    days: [
      [
        "Settle in together",
        "Travel to Araku, check in and have lunch. Keep the afternoon free for a short nature walk and resort games before dinner.",
      ],
      [
        "Caves and local art",
        "After breakfast, visit Pets and Wings and Borra Caves. Plan a picnic lunch and a waterfall stop if accessible. Finish with a tribal art activity, a performance and a bonfire if permitted.",
      ],
      [
        "Coffee and the road home",
        "Leave time for an early view of the hills and breakfast. Browse the Coffee Museum and souvenir shops, have lunch and return to Vizag around 6 pm.",
      ],
    ],
    includes:
      "Air-conditioned family vehicle, two resort nights, meals, children’s activities, admission, a cultural performance and a bonfire.",
    extra:
      "Insurance, personal purchases and extra activities. Ask for a whole-family price with ages and room sharing.",
  },
].map((o) => ({
  ...o,
  meals: true,
  duration:
    o.days.length === 1
      ? "1 Day"
      : o.days.length +
        " Days / " +
        (o.days.length - 1) +
        (o.days.length === 2 ? " Night" : " Nights"),
}));
