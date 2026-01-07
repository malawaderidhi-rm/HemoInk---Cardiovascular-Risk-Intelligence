
export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other'
}

export interface PatientData {
  patientName: string;
  age: number;
  gender: Gender;
  systolicBP: number;
  diastolicBP: number;
  cholesterolTotal: number;
  cholesterolHDL: number;
  cholesterolLDL: number;
  bmi: number;
  isSmoker: boolean;
  hasDiabetes: boolean;
  restingHeartRate: number;
  exercisePerWeek: number;
}

export interface RegressionPoint {
  x: number;
  y: number;
  trend: number;
}

export interface HistoryEntry {
  id: string;
  patientName: string;
  date: number; // timestamp
  riskScore: number;
  classification: 'Low' | 'Moderate' | 'High' | 'Very High';
}

export interface PredictionResult {
  riskScore: number; // 0 to 1
  classification: 'Low' | 'Moderate' | 'High' | 'Very High';
  metrics: {
    precision: number;
    recall: number;
    f1: number;
    accuracy: number;
    auc: number;
  };
  rocData: { fpr: number; tpr: number }[];
  regressionData: RegressionPoint[];
  confusionMatrix: {
    tp: number;
    fp: number;
    fn: number;
    tn: number;
  };
}

export interface DetailedReport {
  summary: string;
  recommendations: string[];
  medicalAnalysis: string;
}
