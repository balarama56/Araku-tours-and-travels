import { guidePlaces, places } from "./data";

const base = [
  places[2],
  places[3],
  places[1],
  places[0],
  { ...places[1], photo: 7, author: "Arkadeep Meta", file: "Katiki_Waterfall" },
  { ...places[1], photo: 6, author: "Imahesh3847", file: "Inside_borra_caves" },
  {
    ...places[1],
    photo: 5,
    author: "Raj",
    file: "Scenic_view_in_Araku_Valley",
  },
  { ...places[2], photo: 3, author: "IM3847", file: "Valley_near_lambasinghi" },
];
const names = [
  "Rolling green hills",
  "Morning mist",
  "Forest road",
  "Valley meadows",
  "View from Kailasagiri",
  "Fields of gold",
  "Borra Caves",
  "Katiki Waterfall",
  "Vanjangi at sunrise",
  "Clouds over the ridge",
];
const descriptions = [
  "Sunlit fields and trees in Araku Valley",
  "Mist settling between the hills of Lambasingi",
  "Sunlight on a winding road through Maredumilli forest",
  "Green slopes beside a valley stream near Lambasingi",
  "Vizag city and the Bay of Bengal seen from Kailasagiri",
  "Yellow fields below the Araku hills",
  "Illuminated rock formations inside Borra Caves",
  "Katiki Waterfall descending through dense forest",
  "Visitors watching sunrise above the clouds at Vanjangi",
  "Green hills and low clouds near Paderu",
];

const vanjangi = guidePlaces.find((p) => p.slug === "vanjangi")!;
function numbered(p: typeof vanjangi) {
  return {
    ...p,
    label: names[p.photo],
    alt: descriptions[p.photo],
    preview: "/tour-" + p.photo + ".webp",
    src: "/" + p.photo + ".webp",
  };
}
export const homePhotos = base.map(numbered);
const sunrise = numbered(vanjangi);
const ridge = numbered({
  ...vanjangi,
  photo: 9,
  author: "Muralikrishna m",
  file: "Vanjangi_hills_-_paderu_-_andhrapradesh_(4)",
});
const beach = {
  ...places[0],
  label: "Rushikonda Beach",
  alt: "The sandy bay at Rushikonda Beach in Vizag",
  author: "Bhuvanpolaki",
  file: "Rushikonda_Beach_Vizag",
  src: "/vizag-rushikonda.webp",
  preview: "/vizag-rushikonda.webp",
};
const submarine = {
  ...places[0],
  label: "INS Kursura",
  alt: "INS Kursura submarine museum on Beach Road in Vizag",
  author: "Raja Ramakrishna Chinna Swamy Naidu",
  file: "INS_Kursura_Submarine_Museum",
  src: "/vizag-kursura.webp",
  preview: "/vizag-kursura.webp",
};
const river = {
  ...places[3],
  label: "Forest river",
  alt: "Water flowing around boulders in Maredumilli forest",
  author: "S. Sri Harsha",
  file: "MAREDUMILLI_-_river_from_the_falls",
  src: "/maredumilli-river-1152.webp",
  preview: "/maredumilli-river-640.webp",
};
const falls = {
  ...places[3],
  label: "Jalatarangini Falls",
  alt: "Jalatarangini Waterfalls cascading over dark rocks in Maredumilli",
  author: "Mahesh Pitani",
  file: "Jala_Tarangini_water_falls_at_Maredumilli",
  src: "/maredumilli-jalatarangini-1152.webp",
  preview: "/maredumilli-jalatarangini-640.webp",
};
const [mist, road, valley, city, katiki, caves, fields, meadows] = homePhotos;
export const galleryPhotos = [
  sunrise,
  road,
  beach,
  valley,
  mist,
  city,
  katiki,
  ridge,
  caves,
  river,
  fields,
  submarine,
  meadows,
  falls,
];
