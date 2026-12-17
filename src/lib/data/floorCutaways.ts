export type FloorId = "base" | "storey" | "roof";

export interface FloorMeta {
  id: FloorId;
  numeral: string;
  label: string;
  title: string;
}

export const FLOOR_CUTAWAYS: readonly [FloorMeta, ...FloorMeta[]] = [
  {
    id: "base",
    numeral: "00",
    label: "Ground Floor",
    title: "Ground Pavilion — 3D Room Cutaway",
  },
  {
    id: "storey",
    numeral: "01",
    label: "First Floor",
    title: "Private Suites & Void — 3D Room Cutaway",
  },
  {
    id: "roof",
    numeral: "02",
    label: "Terrace & Skylight",
    title: "Terrace Canopy — 3D Structure Cutaway",
  },
];
