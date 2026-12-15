export interface SustainabilityPillar {
  numeral: string;
  title: string;
  materialPractice: string;
  longTermValue: string;
}

export const SUSTAINABILITY_PILLARS: readonly SustainabilityPillar[] = [
  {
    numeral: "01",
    title: "Passive Daylight & Natural Ventilation",
    materialPractice:
      "Orienting window openings, deep overhanging slabs, courtyard voids, and ventilated stairwell stacks to mitigate peak Indian summer heat gain before mechanical cooling engages.",
    longTermValue:
      "Lower daytime artificial lighting demand and cooler interior microclimates across seasons.",
  },
  {
    numeral: "02",
    title: "Durable, Repairable Material Selection",
    materialPractice:
      "Prioritising regionally quarried stone, solid timber sections, mineral lime plasters, and non-flaking finishes instead of short-lifecycle veneers glued over brittle substrates.",
    longTermValue:
      "Surfaces develop quiet patina over decades and accept localised repair instead of full room replacement.",
  },
  {
    numeral: "03",
    title: "Low-VOC Finishes & Indoor Air Quality",
    materialPractice:
      "Specifying water-borne coatings, low-emission adhesives, and formaldehyde-controlled core boards inside inhabited bedrooms, nurseries, and offices.",
    longTermValue:
      "Healthier post-handover air quality without harsh chemical off-gassing inside climate-controlled rooms.",
  },
  {
    numeral: "04",
    title: "Modular Waste Minimisation & Craft Continuity",
    materialPractice:
      "Dimensioning cabinetry, tiling grids, and stone cutting sheets around standard block and slab yields alongside regional artisans.",
    longTermValue:
      "Substantially lower site off-cut landfill debris while supporting skilled trade workmanship.",
  },
] as const;
