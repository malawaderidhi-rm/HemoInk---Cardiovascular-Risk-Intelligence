
import { GoogleGenAI, Type } from "@google/genai";
import { PatientData, PredictionResult } from "../types";

export const generateHeartRiskReport = async (patient: PatientData, result: PredictionResult) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    I am a student working on a heart risk detector project. Please help me write a simple, friendly, and easy-to-read medical report for a patient based on these results:
    
    Patient Name: ${patient.patientName}
    Age: ${patient.age}
    Gender: ${patient.gender}
    Blood Pressure: ${patient.systolicBP}/${patient.diastolicBP}
    Cholesterol: LDL ${patient.cholesterolLDL}, HDL ${patient.cholesterolHDL}
    BMI: ${patient.bmi}
    Smoker: ${patient.isSmoker ? 'Yes' : 'No'}
    Diabetes: ${patient.hasDiabetes ? 'Yes' : 'No'}
    
    Our program calculated a risk score of ${(result.riskScore * 100).toFixed(1)}% which means they are in the "${result.classification}" category.
    
    Please provide:
    1. A summary that explains the result in plain English.
    2. A list of 3-5 simple things the patient can do to stay healthy.
    3. A brief explanation of how their specific numbers (like BP or BMI) affected this score.
    
    Format the response as JSON.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          medicalAnalysis: { type: Type.STRING }
        },
        required: ["summary", "recommendations", "medicalAnalysis"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};
