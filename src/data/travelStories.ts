import type { Code } from "@/components/TravelFlags";

/** Instagram-style travel stories. Images are covers from @iamkartiksetia posts. */

export type StorySlide = {
  src: string;
  place: string;
  line: string;
  /** A short "did you know" about the place. */
  fact: string;
  code: Code;
};

export type StoryTrip = {
  id: string;
  label: string;
  title: string;
  cover: string;
  code: Code;
  slides: StorySlide[];
};

const s = (name: string) => `/travel/stories/${name}.jpg`;

export const storyTrips: StoryTrip[] = [
  {
    id: "europe-26",
    label: "Europe ’26",
    title: "Europe trip · Droidcon week and beyond",
    cover: s("berlin"),
    code: "de",
    slides: [
      { src: s("berlin"), place: "Berlin", line: "Part 1 — the Wall, trams and sunsets.", fact: "Berlin has more bridges than Venice.", code: "de" },
      { src: s("munich"), place: "Munich", line: "Part 2 — old town, palaces and a lot of rain.", fact: "The New Town Hall’s Glockenspiel still puts on a show every day.", code: "de" },
      { src: s("garmisch"), place: "Garmisch", line: "Part 3 — a day in the Bavarian Alps, 90 minutes from Munich.", fact: "Zugspitze, Germany’s highest peak (2,962 m), sits right above the town.", code: "de" },
      { src: s("europe-night"), place: "Europe at night", line: "My night walks in Europe — straight out of a Netflix scene.", fact: "Most old European city centres were built long before cars — made for walking.", code: "de" },
      { src: s("germany"), place: "Germany", line: "Cobblestones, quiet streets and a bit of sunshine.", fact: "Germany has roughly 25,000 castles and castle ruins.", code: "de" },
    ],
  },
  {
    id: "uk",
    label: "UK",
    title: "United Kingdom · London & Scotland",
    cover: s("tower-bridge"),
    code: "gb",
    slides: [
      { src: s("tower-bridge"), place: "Tower Bridge, London", line: "Lit up and still opening for tall ships.", fact: "Tower Bridge opened in 1894 and still lifts around 800 times a year.", code: "gb" },
      { src: s("london-yoda"), place: "Trafalgar Square, London", line: "October 2017 — a floating Yoda and me.", fact: "Nelson’s Column in Trafalgar Square is guarded by four bronze lions.", code: "gb" },
      { src: s("edinburgh"), place: "Edinburgh, Scotland", line: "Colourful Victoria Street — the most photogenic corner of the old town.", fact: "Edinburgh Castle stands on an extinct volcano.", code: "sco" },
    ],
  },
  {
    id: "himachal",
    label: "Himachal",
    title: "Himachal Pradesh · mountains on repeat",
    cover: s("chitkul"),
    code: "in",
    slides: [
      { src: s("chitkul"), place: "Chitkul", line: "Prayer flags, snow peaks and the last village on the road.", fact: "Chitkul is often called the last inhabited village near the India–Tibet border.", code: "in" },
      { src: s("bir"), place: "Bir", line: "Embrace nature — tea gardens and green hills.", fact: "Bir Billing is one of the world’s top paragliding spots and hosted the 2015 Paragliding World Cup.", code: "in" },
      { src: s("pulga"), place: "Pulga", line: "A wooden village deep in the Parvati Valley.", fact: "Pulga is known for its ‘fairy forest’ of tall deodar trees.", code: "in" },
      { src: s("kasol"), place: "Kasol", line: "Pine forests and the sound of the Parvati river.", fact: "Kasol sits at about 1,580 m on the banks of the Parvati.", code: "in" },
    ],
  },
  {
    id: "north-india",
    label: "Desert & Ganga",
    title: "Rajasthan & Uttarakhand",
    cover: s("rishikesh"),
    code: "in",
    slides: [
      { src: s("rishikesh"), place: "Rishikesh", line: "River rafting on the Ganga.", fact: "Rishikesh is called the ‘Yoga Capital of the World’.", code: "in" },
      { src: s("jaisalmer"), place: "Jaisalmer", line: "Carved sandstone doorways in the Golden City.", fact: "Jaisalmer Fort is one of the few ‘living forts’ — people still live inside it.", code: "in" },
    ],
  },
  {
    id: "thailand",
    label: "Thailand",
    title: "Thailand · let’s go Pattaya",
    cover: s("pattaya"),
    code: "th",
    slides: [
      { src: s("pattaya"), place: "Pattaya", line: "Turquoise water and long-tail boats.", fact: "Long-tail boats get their name from the long propeller shaft on the engine.", code: "th" },
    ],
  },
];

/** "Where am I?" quiz rounds — photos without text on them. */
export const quizRounds = [
  { src: s("edinburgh"), answer: "Edinburgh", options: ["Edinburgh", "Amsterdam", "Prague"] },
  { src: s("jaisalmer"), answer: "Jaisalmer", options: ["Udaipur", "Jaisalmer", "Agra"] },
  { src: s("kasol"), answer: "Kasol", options: ["Munnar", "Shillong", "Kasol"] },
  { src: s("tower-bridge"), answer: "London", options: ["London", "Budapest", "Paris"] },
  { src: s("rishikesh"), answer: "Rishikesh", options: ["Goa", "Rishikesh", "Kerala"] },
];
