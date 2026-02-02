export type SeverityLevel = 'low' | 'medium' | 'high';

export interface DiseaseResult {
  id: string;
  name: string;
  scientificName: string;
  confidence: number;
  severity: SeverityLevel;
  description: string;
  symptoms: string[];
  causes: string[];
  treatment: TreatmentAdvice;
}

export interface TreatmentAdvice {
  immediate: string[];
  preventive: string[];
  products: ProductRecommendation[];
  timing: string;
}

export interface ProductRecommendation {
  name: string;
  type: 'organic' | 'chemical' | 'biological';
  dosage: string;
  cost: 'low' | 'medium' | 'high';
}

export interface AnalysisState {
  status: 'idle' | 'uploading' | 'analyzing' | 'complete' | 'error';
  imageUrl: string | null;
  result: DiseaseResult | null;
  error: string | null;
}
