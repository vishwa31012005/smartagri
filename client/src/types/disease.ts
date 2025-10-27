export interface Disease {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  symptoms: string[];
  causes: string[];
  treatment: string[];
  prevention: string[];
  recoveryTime: string;
  severity: 'Mild' | 'Moderate' | 'Severe';
  imageUrl: string;
}

export interface AnalysisResult {
  id: string;
  diseaseId: string;
  diseaseName: string;
  confidence: number;
  imageUrl: string;
  timestamp: string;
  isHealthy: boolean;
}