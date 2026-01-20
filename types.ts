
export enum ResponseType {
  CONFORME = 'CONFORME',
  NAO_CONFORME = 'NAO_CONFORME',
  NAO_SE_APLICA = 'NAO_SE_APLICA'
}

export interface ChecklistItem {
  id: number;
  title: string;
  category?: string;
  instructions: string;
  recommendations: string[];
}

export interface VisitData {
  producerName: string;
  farmName: string;
  route: string;
  technicianName: string;
  date: string;
  notes: string;
  answers: Record<number, ResponseType>;
}

export interface VisitRecord {
  id: string;
  date: string;
  producerName: string;
  route: string;
  conformity: string;
  technicianName: string;
}

export interface Statistics {
  conformities: number;
  nonConformities: number;
  notApplicable: number;
  totalScore: number;
  percentConforming: string;
  percentNonConforming: string;
}
