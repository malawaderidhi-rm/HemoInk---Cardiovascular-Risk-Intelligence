
import { PatientData, PredictionResult } from "../types";

export const simulatePrediction = (data: PatientData): PredictionResult => {
  let score = 0;
  score += (data.age / 100) * 0.3;
  if (data.systolicBP > 140) score += 0.2;
  if (data.diastolicBP > 90) score += 0.1;
  if (data.cholesterolLDL > 160) score += 0.15;
  if (data.cholesterolHDL < 40) score += 0.1;
  if (data.isSmoker) score += 0.25;
  if (data.hasDiabetes) score += 0.2;
  if (data.bmi > 30) score += 0.15;
  
  const finalScore = Math.min(Math.max(score, 0), 1);
  
  let classification: 'Low' | 'Moderate' | 'High' | 'Very High' = 'Low';
  if (finalScore > 0.8) classification = 'Very High';
  else if (finalScore > 0.5) classification = 'High';
  else if (finalScore > 0.3) classification = 'Moderate';

  const rocData = Array.from({ length: 20 }, (_, i) => ({
    fpr: i / 19,
    tpr: Math.pow(i / 19, 0.4)
  }));

  // Simulate Regression Data (e.g., Age vs Predicted Risk)
  const regressionData = Array.from({ length: 30 }, (_, i) => {
    const x = 20 + i * 2; // Age range
    const baseLine = 0.1 + (x / 100) * 0.7;
    return {
      x,
      y: Math.max(0, Math.min(1, baseLine + (Math.random() - 0.5) * 0.2)),
      trend: baseLine
    };
  });

  return {
    riskScore: finalScore,
    classification,
    metrics: {
      precision: 0.88,
      recall: 0.84,
      f1: 0.86,
      accuracy: 0.91,
      auc: 0.94
    },
    rocData,
    regressionData,
    confusionMatrix: {
      tp: 840,
      fp: 120,
      fn: 160,
      tn: 8880
    }
  };
};
