// Ponuka products that have the interactive 3D viewer enabled — i.e. their
// DetailOfferPage is given a non-empty `iframeUrl` (a SketchUp 3D Warehouse model).
// This is the single list powering the homepage "Prezrite si v 3D" showcase; keep
// it in sync with the per-page `iframeUrl` values under (public)/ponuka/**.
// (`na-mieru` variants use iframeUrl="" and are intentionally excluded.)

export interface Product3D {
  title: string;
  href: string;
  image: string;
  description: string;
}

const products3d: Product3D[] = [
  {
    title: "Altánok Standard",
    href: "/ponuka/altanok/standard",
    image: "/images/altanok/standard.png",
    description:
      "Dokonalé miesto na oddych v tieni alebo posedenie s priateľmi a rodinou.",
  },
  {
    title: "Pergola Linda",
    href: "/ponuka/pergola/linda",
    image: "/images/pergola/linda.png",
    description:
      "Elegantné a praktické riešenie, ktoré prináša štýlový tieň do exteriéru.",
  },
  {
    title: "Pergola Random",
    href: "/ponuka/pergola/random",
    image: "/images/pergola/random.png",
    description:
      "Moderné a netradičné riešenie s unikátnym dizajnom pre záhradu či terasu.",
  },
  {
    title: "Prístrešok Carport",
    href: "/ponuka/pristresok/carport",
    image: "/images/pristresok/carport.png",
    description:
      "Chráni auto pred dažďom, snehom aj slnkom – s miestom až pre dve vozidlá.",
  },
  {
    title: "Prístrešok Zasklenie",
    href: "/ponuka/pristresok/zasklenie",
    image: "/images/pristresok/zasklenie.png",
    description:
      "Ochrana priestoru pred počasím s moderným dizajnom a pohodlím.",
  },
  {
    title: "Záhradný domček Cubic",
    href: "/ponuka/zahradny-domcek/cubic",
    image: "/images/zahradny-domcek/cubic.png",
    description:
      "Moderný záhradný domček spájajúci funkčnosť a štýlový dizajn.",
  },
  {
    title: "Záhradný domček Open Field Zone",
    href: "/ponuka/zahradny-domcek/open-field-zone",
    image: "/images/zahradny-domcek/open-field.png",
    description:
      "Vzdušné riešenie pre exteriér spájajúce funkčnosť s elegantným dizajnom.",
  },
];

export default products3d;
