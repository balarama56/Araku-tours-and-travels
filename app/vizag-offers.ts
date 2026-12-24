import { phone } from "./data";
const south = {
  title: "Simhachalam and the harbour headlands",
  stops: [
    [
      "Simhachalam Temple",
      "Start in the hills at the temple. Allow time for the queue before travelling south to the coast.",
    ],
    [
      "Yarada Beach and Dolphin’s Nose",
      "Take a break on Yarada Beach, then head up to the lighthouse and the Dolphin’s Nose viewpoint for a look across the harbour.",
    ],
    [
      "Sagar Durga Temple and City Central Park",
      "Visit the hillside shrine and finish with a walk in the park before your drop in Vizag.",
    ],
  ],
};
const museums = [
  "Beach Road museums",
  "Begin with the local history collection at Visakha Museum. Continue to the INS Kursura submarine and TU-142 aircraft museums to explore the city’s naval heritage.",
];
export const offers = [
  {
    slug: "vizag-one-day-tour-package",
    name: "Vizag Day Trip",
    price: 6000,
    duration: "1 Day",
    stay: "No hotel night, same-day return",
    best: "Travellers with a single day in Vizag who want to be back by evening.",
    photo: "Shiva and Parvati at Kailasagiri",
    detail:
      "Visit Rushikonda, Kailasagiri and the naval museums by private cab, with a same-day return after RK Beach.",
    days: [
      {
        title: "From the hilltop to Beach Road",
        stops: [
          [
            "Rushikonda Beach",
            "Meet your driver at your Vizag hotel, the railway station or the airport. Start with a walk along the curved shoreline at Rushikonda.",
          ],
          [
            "Kailasagiri",
            "Head uphill to the Shiva and Parvati statues and look out over the bays you’ve just driven past.",
          ],
          [
            "Submarine and aircraft museums",
            "Step inside INS Kursura to see the crew quarters, then visit the TU-142 aircraft across Beach Road.",
          ],
          [
            "RK Beach and return",
            "Finish on the promenade. Your driver will take you back to your chosen Vizag drop point the same day.",
          ],
        ],
      },
    ],
  },
  {
    slug: "vizag-2-days-tour-package",
    name: "Vizag 2D/1N",
    price: 9000,
    duration: "2 Days / 1 Night",
    stay: "1 night in Vizag",
    best: "Couples and small groups looking for beaches, museums and temples over a weekend.",
    photo: "Beach Road and the submarine museum",
    detail:
      "Spend a weekend on Beach Road and the southern coast, with a night in Vizag between the museum visits and Simhachalam.",
    days: [
      {
        title: "The northern beaches and city waterfront",
        stops: [
          [
            "TTD Temple and Ramanaidu Studio",
            "Start at the coastal TTD temple, then follow the hill road to the film studio above the sea.",
          ],
          [
            "Rushikonda and Kailasagiri",
            "Pause by the water at Rushikonda before climbing to the Shiva and Parvati statues for a panoramic view of the coastline.",
          ],
          museums,
          [
            "RK Beach",
            "Spend the evening on the promenade before returning to your Vizag hotel for the night.",
          ],
        ],
      },
      south,
    ],
  },
  {
    slug: "vizag-3-days-tour-package",
    name: "Vizag 3D/2N",
    price: 14000,
    duration: "3 Days / 2 Nights",
    stay: "2 nights in Vizag",
    best: "Families and first-time visitors who want a slower pace with Bheemili Beach, the zoo and VUDA Park.",
    photo: "Waves breaking on the rocky Vizag coastline",
    detail:
      "Travel the Bheemili coast, explore the zoo and museums, then head south to Yarada and Dolphin’s Nose. Stay both nights in Vizag.",
    days: [
      {
        title: "The Bheemili coast and zoo",
        stops: [
          [
            "Bheemili Beach",
            "Begin on the quieter northern shore, with time to walk by the sea before the drive back towards the city.",
          ],
          [
            "TTD Temple and Ramanaidu Studio",
            "Stop at the temple and visit the hilltop studio for views across the Bay of Bengal.",
          ],
          [
            "Zoo Park and Rushikonda Beach",
            "Explore the shaded paths at Indira Gandhi Zoological Park, then unwind by the water at Rushikonda. Spend the night in Vizag.",
          ],
        ],
      },
      {
        title: "Kailasagiri and the seafront",
        stops: [
          [
            "Kailasagiri",
            "Start with the hilltop gardens, the Shiva and Parvati statues and a wide view of the city beaches.",
          ],
          museums,
          [
            "VUDA Park and RK Beach",
            "Take a break in the park before a sunset walk along RK Beach. Return to your Vizag hotel for the second night.",
          ],
        ],
      },
      south,
    ],
  },
];
export type VizagOffer = (typeof offers)[number];
export const fareFor = (o: VizagOffer) =>
  "Starting from ₹" + o.price.toLocaleString("en-IN") + "/couple";
export const quote = (name: string) =>
  "https://wa.me/" +
  phone +
  "?text=" +
  encodeURIComponent(
    "Hello! Please send me a quote for " +
      name +
      " with availability, pickup options and inclusions.",
  );
