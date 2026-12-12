import { MADA_PARSED_DATABASE } from "./madaParsed";

export interface MadagascarMedicament {
  codeProduit: string;
  nomCommercial: string;
  dci: string;
  presentation: string;
  fabriquant: string;
  laboratoire: string;
  cisEquiv?: string; // Matching French CIS code for official RCP/Notice lookup when available
  hasRcp?: boolean; // Set to false for traditional/phytotherapy/essential oils/herbal items without ANSM RCP
}

export const MADAGASCAR_DATABASE: MadagascarMedicament[] = MADA_PARSED_DATABASE;

