
export enum AppState {
  IDLE = 'IDLE',
  SCANNING = 'SCANNING',
  ANALYZING = 'ANALYZING',
  RESTORING = 'RESTORING',
  RESULT = 'RESULT'
}

export interface ForensicReport {
  aiSynthesisConfidence: number;
  filterProbability: number;
  authenticityScore: number;
  detectedAnomalies: string[];
  verdict: 'GENUINE' | 'MANIPULATED' | 'HIGH_PROBABILITY_DEEPFAKE';
}

export interface RestorationResult {
  originalImage: string;
  restoredImage: string;
  forensicNotes: string;
}
