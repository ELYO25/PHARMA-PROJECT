
export enum CytoType {
  CYP1A2 = '1A2',
  CYP2B6 = '2B6',
  CYP2C8 = '2C8',
  CYP2C9 = '2C9',
  CYP2C19 = '2C19',
  CYP2D6 = '2D6',
  CYP2E1 = '2E1',
  CYP3A4_5 = '3A4/5',
  PGP = 'Pgp'
}

export enum Role {
  SUBSTRATE = 'substrate',
  INHIBITOR = 'inhibitor',
  INDUCER = 'inducer'
}

export enum Strength {
  MAJOR = 'major',
  MINOR = 'minor',
  STRONG = 'strong',
  MODERATE = 'moderate'
}

export interface DrugInteraction {
  cypName: CytoType;
  role: Role;
  strength: Strength;
  hasActiveMetabolite?: boolean;
}

export interface Drug {
  id: string;
  name: string;
  classes: string[];
  interactions: DrugInteraction[];
}

export interface SpecificRule {
  targetA: string; // drug name OR class name
  targetB: string; // drug name OR class name
  level: ConstraintLevel;
  mechanism: string;
  recommendation: string;
  type: 'pharmacocinétique' | 'pharmacodynamique';
}

export enum Severity {
  LOW = 'faible',
  MODERATE = 'modéré',
  HIGH = 'sévère',
  UNKNOWN = 'inconnu'
}

export enum ConstraintLevel {
  CI = 'Contre-indication',
  ASDEC = 'Association déconseillée',
  PE = 'Précaution d\'emploi',
  APEC = 'À prendre en compte'
}

export interface InteractionResult {
  severity?: Severity;
  constraintLevel?: ConstraintLevel;
  mechanism: string;
  recommendation: string;
  cypName?: CytoType;
  type: 'pharmacocinétique' | 'pharmacodynamique';
  targetA?: string;
  targetB?: string;
  involvedDrugs?: string[];
}
