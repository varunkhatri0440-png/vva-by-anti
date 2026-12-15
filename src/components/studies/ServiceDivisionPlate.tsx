import { ArchitectureDatumStudy } from "./ArchitectureDatumStudy";
import { ConstructionTectonicStudy } from "./ConstructionTectonicStudy";
import { InteriorGalleryStudy } from "./InteriorGalleryStudy";

export type ServicePlateDivision = "interior-design" | "architecture" | "construction";

interface ServiceDivisionPlateProps {
  division: ServicePlateDivision;
  className?: string;
}

/** Tailors the subpage hero orthographic plate to match its parent division grammar. */
export function ServiceDivisionPlate({
  division,
  className = "",
}: ServiceDivisionPlateProps) {
  switch (division) {
    case "architecture":
      return <ArchitectureDatumStudy className={className} />;
    case "construction":
      return <ConstructionTectonicStudy className={className} />;
    case "interior-design":
    default:
      return <InteriorGalleryStudy className={className} />;
  }
}
