import { offers } from "./vizag-offers";
import { hillOffers } from "./araku-offers";
import { type VizagOffer } from "./vizag-offers";

type Pair = [string, string];
export type PlaceGuide = {
  meta: string;
  alt: string;
  area: string;
  time: string;
  when: string;
  heading: string;
  highlights: Pair[];
  faq: Pair[];
  nearby: string[];
  tour: VizagOffer;
  focus?: string;
};
const [day, overnight, valley] = hillOffers;
export const placeGuides: Record<string, PlaceGuide> = {
  "borra-caves-tour": {
    meta: "Borra Caves from Vizag | Cave Walk, Steps & Araku Route",
    alt: "Light falling on limestone formations inside Borra Caves",
    area: "Ananthagiri Hills",
    time: "45–90 min",
    when: "Morning",
    tour: day,
    heading: "Inside the limestone chambers",
    highlights: [
      [
        "Follow the water",
        "Look up for tapered stalactites hanging from the roof. Below them, stalagmites rise from the floor where mineral-rich drops have landed. In places the two meet to form columns.",
      ],
      [
        "Make room for the climb",
        "The route descends into a broad, illuminated chamber. Pause on the landings for a wider view and save time for the return up the stairs. The walk can take longer when groups arrive together.",
      ],
      [
        "Continue into coffee country",
        "On the Vizag to Araku drive, aim to see the caves before lunch. Continue through Ananthagiri for a plantation stop, then choose Galikonda or a town museum according to the time left.",
      ],
    ],
    faq: [
      [
        "How far are Borra Caves from Vizag?",
        "The caves are roughly 90 km by road from Visakhapatnam. Your city pickup point, hill traffic and stops along the way affect the journey time.",
      ],
      [
        "Which station serves Borra Caves?",
        "Borra Guhalu is the nearby railway station. Check that your train stops there and arrange the onward transfer before boarding.",
      ],
      [
        "Can someone who avoids stairs see the main chamber?",
        "The usual visitor route involves a descent and a climb back up. Check current access with the site team before purchasing tickets if anyone needs a step-free route.",
      ],
      [
        "Can I add Katiki Waterfalls after the caves?",
        "Only if the local approach is open and you have enough time for the transfer and walk. Ask for a separate estimate before committing to a same-day return.",
      ],
    ],
    nearby: [
      "katiki-waterfalls",
      "pets-and-wings-araku-valley",
      "coffee-plantation-tour",
    ],
  },
  "chaparai-waterfalls": {
    meta: "Chaparai Waterfalls, Araku | Dumbriguda Cascade Guide",
    alt: "Water spreading across the broad rock shelves at Chaparai",
    area: "Dumbriguda",
    time: "30–60 min",
    when: "Daylight",
    tour: overnight,
    heading: "Where the stream spreads across the rock",
    highlights: [
      [
        "See the full width",
        "Start from the viewing area above the bank. From here you can see the stream split into narrow channels and rejoin below the sloping stone. A wide photograph captures the shape better than a close crop.",
      ],
      [
        "Plan for changing water levels",
        "After rain, the channels can merge into a much wider flow. In drier weather, more of the smooth rock is exposed. Keep to the designated bank and follow local barriers.",
      ],
      [
        "Build a valley morning",
        "Leave your Araku hotel after breakfast, take a short walk at the pinery and continue to Chaparai. On a Lambasingi transfer day, decide here how much daylight remains for Kothapalli.",
      ],
    ],
    faq: [
      [
        "Are Chaparai and Dumbriguda Waterfalls the same place?",
        "Yes. Both names refer to the low cascade over broad rock shelves on the Dumbriguda side of Araku.",
      ],
      [
        "Is Chaparai a vertical waterfall like Katiki?",
        "Chaparai flows over sloping stone in a series of shallow drops. Katiki falls down a much steeper rock face and usually takes a longer approach.",
      ],
      [
        "Should we include swimming in a Chaparai visit?",
        "Plan a bank-side visit. Water levels and access restrictions change, and wet stone can be slippery even when the stream looks gentle.",
      ],
      [
        "Can we visit Chaparai while returning to Vizag?",
        "Yes, if the route allows. On the two-day Araku itinerary it fits after the gardens and Pine Valley, before the return drive.",
      ],
    ],
    nearby: ["araku-pinery", "padmapuram-gardens", "katiki-waterfalls"],
  },
  "pets-and-wings-araku-valley": {
    meta: "Pets and Wings Araku Valley | Family Stop near Borra Caves",
    alt: "Colourful macaw mural at the Pets and Wings entrance",
    area: "Borra Caves route",
    time: "30–45 min",
    when: "Before the cave visit",
    tour: day,
    heading: "A short stop for curious children",
    highlights: [
      [
        "Find the painted entrance",
        "Look for the bright bird mural on arrival. Agree on a meeting point with the driver before going inside so the family can leave together for Borra Caves.",
      ],
      [
        "Watch at the animals’ pace",
        "Give children time to notice feathers, calls and feeding behaviour from the visitor side of the enclosures. Ask staff which areas are open and follow their guidance about handling and food.",
      ],
      [
        "Keep the cave visit in reach",
        "Allow time for a washroom break and a snack outside the animal areas. If you reach the hills late, check cave admission first and adjust the order of the two visits.",
      ],
    ],
    faq: [
      [
        "Where does Pets and Wings fit on the Araku road?",
        "It is a stop on the Borra Caves side of the route from Vizag. Ask the driver to combine the two before continuing to the valley.",
      ],
      [
        "How long should we allow with young children?",
        "Start with 30 to 45 minutes inside. Leave a little extra time for tickets and getting everyone back into the vehicle.",
      ],
      [
        "Can children feed or hold the birds?",
        "Do not assume an interaction is available. Ask staff what is permitted that day and use only food or activities they specifically allow.",
      ],
      [
        "Is admission covered by the cab fare?",
        "Ask for Pets and Wings admission to be listed on your quote. A cab-only price covers transport, and the attraction may charge separately for entry or activities.",
      ],
    ],
    nearby: [
      "borra-caves-tour",
      "coffee-plantation-tour",
      "padmapuram-gardens",
    ],
  },
  "katiki-waterfalls": {
    meta: "Katiki Waterfalls near Borra Caves | Transfer & Trail Guide",
    alt: "Katiki cascade falling between moss-covered rocks",
    area: "Near Borra Caves",
    time: "2–3 hours with transfer",
    when: "Early daylight",
    tour: overnight,
    heading: "Allow time for the approach",
    highlights: [
      [
        "Confirm the last vehicle point",
        "Ask at the local access point whether the route is open. The sightseeing cab may stop before the rougher section. Establish the return pickup point and local vehicle fare before leaving the cab.",
      ],
      [
        "Walk the final stretch",
        "The path can be uneven and damp. Keep both hands free where the trail narrows and follow the marked route. Allow time for the slowest walker on the way back.",
      ],
      [
        "Watch the cascade from the path",
        "The water drops against a dark rock face framed by greenery. Stay at the permitted viewpoint for photographs. If access closes, use the spare time for a coffee stop on the main hill road.",
      ],
    ],
    faq: [
      [
        "Can my Vizag cab drive all the way to Katiki Falls?",
        "Do not count on a door-to-waterfall transfer. Depending on current conditions, you may need a local vehicle followed by a walk.",
      ],
      [
        "Is the Katiki jeep charge part of the Araku package?",
        "Katiki is an optional detour on selected routes. Confirm the return transfer, any entry charge and waiting time separately with the team.",
      ],
      [
        "Can we visit Katiki during heavy rain?",
        "Check with the local access team on the day. Skip the trail if it is closed or the approach is unsafe, even if the falls were on your original plan.",
      ],
      [
        "Is Katiki suitable for travellers with limited mobility?",
        "The last stretch can involve uneven ground. Ask about the walking distance and surface before committing. A valley viewpoint on the main road may be a better alternative.",
      ],
    ],
    nearby: [
      "borra-caves-tour",
      "chaparai-waterfalls",
      "coffee-plantation-tour",
    ],
  },
  "tribal-museum-araku": {
    meta: "Araku Tribal Museum | Exhibits, Dhimsa & Visitor Guide",
    alt: "Dancers in colourful dress performing together in Araku Valley",
    area: "Araku town",
    time: "45–60 min",
    when: "Late morning",
    tour: valley,
    heading: "Everyday life in the Eastern Ghats",
    highlights: [
      [
        "Start with the village scenes",
        "Look at the way the displays bring cooking, cultivation and storage into one setting. A useful question for children is which materials they recognise from the farms on the drive into Araku.",
      ],
      [
        "Look closely at the craftwork",
        "Allow a second pass for the smaller objects. Jewellery, tools and woven pieces reveal patterns and techniques that are easy to miss while looking at the larger scenes.",
      ],
      [
        "Ask about Dhimsa",
        "Dhimsa is a group dance associated with the region. Ask whether there is a performance during your visit. If you want to record performers, seek their permission first.",
      ],
    ],
    faq: [
      [
        "How much time does the Tribal Museum need?",
        "Allow about 45 minutes to an hour for the galleries. Add time if you want to browse crafts or attend a scheduled cultural programme.",
      ],
      [
        "Is a Dhimsa performance guaranteed with admission?",
        "No. A performance depends on the local programme and availability. Check the schedule separately from museum admission.",
      ],
      [
        "Can I take photographs inside the galleries?",
        "Check the signs at the entrance for room-specific rules and any camera charge. Ask before photographing people, even where display photography is allowed.",
      ],
      [
        "Can I visit both Araku museums in one afternoon?",
        "The Tribal Museum and Coffee Museum make a convenient town pairing. Check last entry at both, see the galleries first and leave the coffee counter for the end.",
      ],
    ],
    nearby: ["araku-coffee-museum", "padmapuram-gardens", "araku-pinery"],
  },
  "padmapuram-gardens": {
    meta: "Padmapuram Gardens, Araku | Toy Train, Huts & Garden Walk",
    alt: "Sculpted entrance arch under trees at Padmapuram Gardens",
    area: "Araku Valley",
    time: "Around 1 hour",
    when: "After breakfast",
    tour: overnight,
    heading: "A slow morning among the trees",
    highlights: [
      [
        "Begin with the planted beds",
        "Follow the garden paths from the entrance and pause at the smaller ornamental plants. The mix of nursery planting, flowering beds and mature trees changes with the season.",
      ],
      [
        "Look for the raised huts",
        "The elevated structures are a distinctive part of the garden. View them from the paths and ask staff which structures visitors can enter before planning a climb.",
      ],
      [
        "Check the toy train first",
        "If a ride matters to your family, ask about the next departure when you arrive. Use the wait for a short loop rather than discovering a queue just before your cab leaves.",
      ],
    ],
    faq: [
      [
        "Does the Padmapuram toy train run every day?",
        "Operating times depend on local conditions and maintenance. Check at the entrance and allow for a separate ticket if the service is running.",
      ],
      [
        "Can visitors stay in the hanging huts?",
        "A garden ticket does not reserve accommodation. Ask the operator whether overnight stays are available for your dates and what facilities are provided.",
      ],
      [
        "Is Padmapuram a good stop before leaving Araku?",
        "Yes. A morning walk after breakfast pairs well with Pine Valley and Chaparai. Arrange luggage storage or have your packed bags in the cab before checkout.",
      ],
      [
        "Which season is best for garden photography?",
        "Cooler mornings from October to February are comfortable for a longer walk. Flowering varies, so plan for foliage and garden structures as well as blooms.",
      ],
    ],
    nearby: ["araku-pinery", "tribal-museum-araku", "chaparai-waterfalls"],
  },
  "araku-pinery": {
    meta: "Araku Pinery & Pine Valley | Woodland Walk and Photo Stops",
    alt: "Tall pine trunks rising from the wooded hillside in Araku",
    area: "Araku Valley",
    time: "20–40 min",
    when: "Early morning",
    tour: overnight,
    heading: "A short walk among the pines",
    highlights: [
      [
        "Look across the slope",
        "Start at the edge of the trees. From here you can see how the lines of trunks follow the contours of the hillside. The ground can be uneven beneath the pine needles.",
      ],
      [
        "Work with the light",
        "For portraits, choose a spot where the light comes through the trees from one side. Take a second, wider frame with someone on the path to show the height of the canopy.",
      ],
      [
        "Continue to Chaparai",
        "Leave the forest while you still have plenty of daylight for the cascades. If the group wants more walking time, put Padmapuram Gardens earlier in the morning.",
      ],
    ],
    faq: [
      [
        "Is Araku Pinery the same stop as Pine Valley?",
        "Drivers may use the names for different pull-offs or a park entrance. Share the location pin or a photo of the spot you want before setting out.",
      ],
      [
        "Do we need to book a photo shoot?",
        "Ask the site manager about photography fees and permission before bringing a tripod, changing outfits or hiring a photographer.",
      ],
      [
        "Can we see the trees without a long trek?",
        "A short visit near an authorised entrance is enough for views of the trunks. Ask your driver about the walking surface between the parking area and the trees.",
      ],
      [
        "What if it rains at the pinery?",
        "Pine needles can conceal wet patches. Keep to firm paths and move the outdoor stop to later in the day if necessary. The museums in town make a useful alternative.",
      ],
    ],
    nearby: [
      "chaparai-waterfalls",
      "padmapuram-gardens",
      "araku-coffee-museum",
    ],
  },
  "araku-coffee-museum": {
    meta: "Araku Coffee Museum | Exhibits, Tasting and Buying Beans",
    alt: "Entrance sign at Araku Coffee Museum",
    area: "Araku town",
    time: "30–60 min",
    when: "After lunch",
    tour: valley,
    heading: "From a coffee cherry to your cup",
    highlights: [
      [
        "Start with the fruit",
        "Follow the displays on growing and picking coffee. Look for the cross section of a cherry to see where the beans sit beneath the skin and pulp.",
      ],
      [
        "Compare the beans",
        "Notice how green coffee changes colour during roasting. If samples are on display, compare the smell of whole beans with freshly ground coffee.",
      ],
      [
        "Choose a brew",
        "Ask the counter which local coffees are available that day. Try one before adding sugar so you can pick out the aroma and decide what to take home.",
      ],
    ],
    faq: [
      [
        "Should I visit the Coffee Museum or a plantation?",
        "Choose the museum for an indoor introduction to processing and brewing. Choose an estate visit for shade trees and coffee plants in the field. You can see both on a drive into Araku.",
      ],
      [
        "Is coffee tasting included in the entry ticket?",
        "Check the current ticket at the counter. Allow a separate budget for drinks, chocolates and coffee to take home.",
      ],
      [
        "Which grind should I buy for a South Indian filter?",
        "Tell the counter you use a metal drip filter and ask for a suitable filter grind. Check whether the blend contains chicory if you prefer pure coffee.",
      ],
      [
        "Can we walk here from the Tribal Museum?",
        "The museums are close together in town. Confirm the open entrances and a convenient crossing before leaving the cab, especially with children.",
      ],
    ],
    nearby: [
      "tribal-museum-araku",
      "coffee-plantation-tour",
      "padmapuram-gardens",
    ],
  },
  "coffee-plantation-tour": {
    meta: "Ananthagiri Coffee Plantations | Araku Road Stops & Estate Walks",
    alt: "Shaded path and railing through the coffee-growing hills",
    area: "Ananthagiri Hills",
    time: "15–30 min",
    when: "Morning drive",
    tour: day,
    heading: "What grows under the canopy",
    highlights: [
      [
        "Find the two layers",
        "Look beneath the tall trees for rows of shorter bushes with glossy leaves. The upper canopy filters the sunlight that reaches the coffee plants.",
      ],
      [
        "Look along the branches",
        "Depending on the season you might see white blossoms or clusters of cherries tucked close to the stems. A close-up from the path shows how the fruit grows without disturbing it.",
      ],
      [
        "Meet a grower",
        "For a longer visit, arrange a local guide through the estate. Ask how the fruit is selected, where it is dried and which parts of the process you can observe that day.",
      ],
    ],
    faq: [
      [
        "How long does a guided coffee walk take?",
        "The suggested 15–30 minutes covers a brief viewpoint stop. Ask the estate for the length of its guided route before fitting it around Borra Caves.",
      ],
      [
        "Will there be ripe coffee cherries when we visit?",
        "Ripening varies with the plot and elevation. Ask about the current crop shortly before travel if seeing red cherries is the reason for your visit.",
      ],
      [
        "Can we enter a coffee estate from the ghat road?",
        "Use an approved stopping area for the view. Get the owner’s permission before going beyond a gate or walking between the bushes.",
      ],
      [
        "Where can I try the finished coffee?",
        "Ask about a tasting when arranging an estate visit. If brewing is unavailable there, plan a stop at the Coffee Museum in Araku town.",
      ],
    ],
    nearby: [
      "borra-caves-tour",
      "pets-and-wings-araku-valley",
      "araku-coffee-museum",
    ],
  },
  kailasagiri: {
    meta: "Kailasagiri Hill Park, Vizag | Ropeway, Statues & Sea Views",
    alt: "White Shiva and Parvati statues on Kailasagiri hill",
    area: "Visakhapatnam",
    time: "2–3 hours",
    when: "Late afternoon",
    tour: offers[0],
    heading: "Vizag from the hilltop",
    highlights: [
      [
        "Trace the coastline",
        "Start at a sea-facing lookout. Follow the curve of the bays towards the headlands, then turn inland to see how the city sits between the hills and the water.",
      ],
      [
        "Walk to Shiva and Parvati",
        "The large white statues are a useful meeting point for groups. Step back across the open space for a photograph that includes both figures and the sky.",
      ],
      [
        "Choose a ride",
        "The ropeway gives an elevated view during the ascent. The hilltop train offers a different perspective within the park. Check both services before deciding how to spend your time.",
      ],
    ],
    faq: [
      [
        "Can we reach Kailasagiri if the ropeway is closed?",
        "A road also leads up the hill. Ask your cab driver to confirm vehicle access, drop-off and parking before leaving the lower station.",
      ],
      [
        "Do the ropeway and toy train use one ticket?",
        "Plan for separate ride costs. Check what each ticket covers and whether your chosen ropeway fare includes the return journey.",
      ],
      [
        "When is the best light for coastline photos?",
        "Late afternoon often gives softer light over the sea. Arrive well before dusk for clear views and check the final descent time if travelling by ropeway.",
      ],
      [
        "Can we include Rushikonda and RK Beach in one day?",
        "Visit Rushikonda first, continue to the hill and finish on Beach Road. Move the hill visit earlier if you want to enter both seafront museums.",
      ],
    ],
    nearby: ["rk-beach", "borra-caves-tour", "coffee-plantation-tour"],
  },
  "rk-beach": {
    meta: "RK Beach, Vizag | Beach Road Walk, Submarine & Aircraft Museums",
    alt: "Beach Road in Vizag beside the INS Kursura submarine museum",
    area: "Visakhapatnam",
    time: "45–90 min",
    when: "Early evening",
    tour: offers[0],
    heading: "A walk along Ramakrishna Beach",
    highlights: [
      [
        "Start at INS Kursura",
        "Look at the length of the submarine from the promenade before going inside. The compact compartments help explain how the crew worked and lived together at sea.",
      ],
      [
        "Cross to the aircraft museum",
        "Look for the large propellers of the TU-142 maritime patrol aircraft. Comparing the aircraft with the submarine gives children two very different views of naval life.",
      ],
      [
        "Finish by the water",
        "Return to the promenade for a slower walk past the beachfront activity. Pick a meeting point before anyone heads off for snacks or photos.",
      ],
    ],
    faq: [
      [
        "Are RK Beach and Ramakrishna Beach different places?",
        "RK Beach is the shortened name for Ramakrishna Beach in Vizag. Beach Road runs along the waterfront, so specify a landmark when arranging your pickup.",
      ],
      [
        "Does the suggested walk include both museums?",
        "Allow 45–90 minutes for the seafront alone. Keep a separate block for museum queues and exhibits, and check each last entry time.",
      ],
      [
        "Is sunrise or evening better at RK Beach?",
        "Choose sunrise to photograph the eastern horizon or take a quieter walk. Choose the evening for the lively promenade after a day of city sightseeing.",
      ],
      [
        "How do I plan Beach Road with a train to catch?",
        "Give the driver your departure time and agree on a firm pickup before entering a queue. If time is short, choose one museum and finish with a brief walk.",
      ],
    ],
    nearby: ["kailasagiri", "borra-caves-tour", "araku-coffee-museum"],
  },
};
