export interface ProcessStepDetail {
  numeral: string;
  name: string;
  vvaDoes: string;
  clientProvides: string;
  clientReceives: string;
}

export const PROCESS_STEPS: readonly ProcessStepDetail[] = [
  {
    numeral: "01",
    name: "Discovery",
    vvaDoes:
      "Conducts an introductory consultation, reviews property constraints or plot location, and determines the right VVA division fit.",
    clientProvides:
      "Property address/city, existing layout plans or photographs if available, and primary objectives.",
    clientReceives:
      "Initial scope direction and alignment on next documentation needed before briefing.",
  },
  {
    numeral: "02",
    name: "Brief",
    vvaDoes:
      "Documents household or team routines, room schedules, storage volumes, accessibility requirements, and aesthetic preferences.",
    clientProvides:
      "Completed requirement input, lifestyle priorities, and realistic target investment band.",
    clientReceives:
      "Formal written Architectural & Interior Brief defining functional programme and project boundaries.",
  },
  {
    numeral: "03",
    name: "Concept",
    vvaDoes:
      "Studies site orientation, zoning alternatives, massing, furniture flow, and overarching materiality direction.",
    clientProvides:
      "Measured feedback on spatial options and material direction samples.",
    clientReceives:
      "Conceptual layout plans, spatial mood directions, and schematic 3D volume views.",
  },
  {
    numeral: "04",
    name: "Design Development",
    vvaDoes:
      "Translates approved concepts into dimensionally coordinated drawings across structure, joinery, lighting, HVAC, and wet services.",
    clientProvides:
      "Timely sign-off on visualisations, fixture selections, and physical finish boards.",
    clientReceives:
      "Good for Construction (GFC) drawing sets, schedules, and specification notebooks.",
  },
  {
    numeral: "05",
    name: "Costing",
    vvaDoes:
      "Compiles detailed Bills of Quantities (BOQ) specifying exact grades, hardware, finishes, and civil work items.",
    clientProvides:
      "Review and commercial approval of contracted specifications prior to trade mobilisation.",
    clientReceives:
      "Transparent itemised BOQ with zero ambiguity across material and trade allowances.",
  },
  {
    numeral: "06",
    name: "Execution",
    vvaDoes:
      "Supervises structural pours, masonry plumb, concealed piping pressure checks, bespoke cabinetry, and on-site finishing.",
    clientProvides:
      "Scheduled milestone sign-offs and physical sample approvals where site nuances emerge.",
    clientReceives:
      "Stage-wise site supervision notes, progressive quality checklists, and photographed updates.",
  },
  {
    numeral: "07",
    name: "Handover",
    vvaDoes:
      "Executes room-by-room snag audits, luminaire testing, water-pressure verification, and final deep cleaning.",
    clientProvides:
      "Joint walkthrough attendance to verify completion against contracted handover records.",
    clientReceives:
      "Project keys, consolidated as-built service drawings, and equipment care documentation.",
  },
  {
    numeral: "08",
    name: "Aftercare",
    vvaDoes:
      "Provides maintenance guidance tailored to natural stones, veneers, finishes, and hardware installed on site, with aftercare where offered.",
    clientProvides:
      "Care inquiries or seasonal servicing requests addressed to the project desk.",
    clientReceives: "Clear material upkeep notes and responsive post-handover guidance.",
  },
] as const;
