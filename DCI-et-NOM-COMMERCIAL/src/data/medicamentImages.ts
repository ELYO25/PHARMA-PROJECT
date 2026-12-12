import smectaFraiseBoite from "../drawable/3196-SMECTA-FRAISE-3G-SACHETS-BUVABLE.jpg";
import smectaFraiseVue2 from "../drawable/F10002194-p2.jpg";

export interface MedicamentPhoto {
  src: string;
  alt: string;
  label: string;
}

const SMECTA_FRAISE_PHOTOS: MedicamentPhoto[] = [
  {
    src: smectaFraiseBoite,
    alt: "SMECTA Fraise 3g sachets buvable",
    label: "Photo 1 — 3196-SMECTA-FRAISE-3G-SACHETS-BUVABLE.jpg",
  },
  {
    src: smectaFraiseVue2,
    alt: "SMECTA Fraise 3g vue complémentaire",
    label: "Photo 2 — F10002194-p2.jpg",
  },
];

// Index par codeProduit (registre Madagascar) pour extension future
const PHOTOS_BY_MADA_CODE: Record<string, MedicamentPhoto[]> = {
  "39672": SMECTA_FRAISE_PHOTOS,
};

export function getMedicamentPhotos(params: {
  codeProduit?: string;
  name?: string;
}): MedicamentPhoto[] {
  if (params.codeProduit && PHOTOS_BY_MADA_CODE[params.codeProduit]) {
    return PHOTOS_BY_MADA_CODE[params.codeProduit];
  }

  if (params.name) {
    const normalized = params.name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    if (normalized.includes("smecta") && normalized.includes("fraise")) {
      return SMECTA_FRAISE_PHOTOS;
    }
  }

  return [];
}
