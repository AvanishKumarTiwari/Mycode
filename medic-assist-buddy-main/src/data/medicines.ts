export interface Medicine {
  id: string;
  name: string;
  category: string;
  symptoms: string[];
  dosage: string;
  sideEffects: string[];
  isOTC: boolean;
  description: string;
}

export const medicines: Medicine[] = [
  {
    id: "1",
    name: "Paracetamol",
    category: "Analgesic / Antipyretic",
    symptoms: ["fever", "headache", "body pain", "toothache"],
    dosage: "500mg, 1-2 tablets every 4-6 hours",
    sideEffects: ["Nausea", "Liver damage (overdose)"],
    isOTC: true,
    description: "Common pain reliever and fever reducer. Safe when used as directed.",
  },
  {
    id: "2",
    name: "Ibuprofen",
    category: "NSAID",
    symptoms: ["headache", "muscle pain", "inflammation", "fever", "menstrual cramps"],
    dosage: "200-400mg every 4-6 hours",
    sideEffects: ["Stomach upset", "Dizziness", "Heartburn"],
    isOTC: true,
    description: "Anti-inflammatory drug that reduces pain, fever, and inflammation.",
  },
  {
    id: "3",
    name: "Cetirizine",
    category: "Antihistamine",
    symptoms: ["allergy", "sneezing", "runny nose", "itching", "watery eyes"],
    dosage: "10mg once daily",
    sideEffects: ["Drowsiness", "Dry mouth", "Fatigue"],
    isOTC: true,
    description: "Antihistamine for allergy relief. Non-drowsy formula available.",
  },
  {
    id: "4",
    name: "Omeprazole",
    category: "Proton Pump Inhibitor",
    symptoms: ["acidity", "heartburn", "acid reflux", "stomach ulcer"],
    dosage: "20mg once daily before meals",
    sideEffects: ["Headache", "Nausea", "Diarrhea"],
    isOTC: true,
    description: "Reduces stomach acid production for heartburn and acid reflux relief.",
  },
  {
    id: "5",
    name: "Loperamide",
    category: "Antidiarrheal",
    symptoms: ["diarrhea", "loose stools", "stomach cramps"],
    dosage: "2mg after first loose stool, then 1mg after each subsequent",
    sideEffects: ["Constipation", "Dizziness", "Nausea"],
    isOTC: true,
    description: "Controls symptoms of diarrhea by slowing gut movement.",
  },
  {
    id: "6",
    name: "Dextromethorphan",
    category: "Cough Suppressant",
    symptoms: ["dry cough", "cough", "throat irritation"],
    dosage: "10-20mg every 4 hours",
    sideEffects: ["Drowsiness", "Dizziness", "Nausea"],
    isOTC: true,
    description: "Suppresses cough reflex for dry, non-productive coughs.",
  },
  {
    id: "7",
    name: "Diphenhydramine",
    category: "Antihistamine / Sleep Aid",
    symptoms: ["insomnia", "allergy", "cold symptoms", "sneezing"],
    dosage: "25-50mg at bedtime",
    sideEffects: ["Drowsiness", "Dry mouth", "Blurred vision"],
    isOTC: true,
    description: "Antihistamine that also helps with sleep. Use short-term only.",
  },
  {
    id: "8",
    name: "Antacid (Calcium Carbonate)",
    category: "Antacid",
    symptoms: ["heartburn", "indigestion", "stomach pain", "acidity"],
    dosage: "500-1000mg as needed",
    sideEffects: ["Constipation", "Gas"],
    isOTC: true,
    description: "Fast-acting relief from heartburn and indigestion.",
  },
  {
    id: "9",
    name: "Guaifenesin",
    category: "Expectorant",
    symptoms: ["chest congestion", "wet cough", "mucus", "phlegm"],
    dosage: "200-400mg every 4 hours",
    sideEffects: ["Nausea", "Vomiting", "Dizziness"],
    isOTC: true,
    description: "Loosens and thins mucus in the airways to make coughs more productive.",
  },
  {
    id: "10",
    name: "Hydrocortisone Cream",
    category: "Topical Corticosteroid",
    symptoms: ["skin rash", "itching", "eczema", "insect bite", "inflammation"],
    dosage: "Apply thin layer 2-3 times daily",
    sideEffects: ["Skin thinning", "Burning sensation"],
    isOTC: true,
    description: "Reduces itching, redness, and inflammation from skin conditions.",
  },
  {
    id: "11",
    name: "Saline Nasal Spray",
    category: "Nasal Decongestant",
    symptoms: ["nasal congestion", "stuffy nose", "sinus pressure", "dry nose"],
    dosage: "2-3 sprays per nostril as needed",
    sideEffects: ["Mild burning sensation"],
    isOTC: true,
    description: "Moisturizes nasal passages and relieves congestion naturally.",
  },
  {
    id: "12",
    name: "Bismuth Subsalicylate",
    category: "Antidiarrheal / Antacid",
    symptoms: ["nausea", "diarrhea", "upset stomach", "indigestion"],
    dosage: "30ml or 2 tablets every 30-60 minutes as needed",
    sideEffects: ["Black stools", "Dark tongue", "Constipation"],
    isOTC: true,
    description: "Relieves nausea, heartburn, indigestion, and diarrhea.",
  },
];

export const severityKeywords = [
  "chest pain",
  "unconscious",
  "severe bleeding",
  "pregnancy",
  "difficulty breathing",
  "seizure",
  "stroke",
  "heart attack",
  "suicidal",
  "poisoning",
  "severe allergic reaction",
  "anaphylaxis",
];

export const allSymptoms = Array.from(
  new Set(medicines.flatMap((m) => m.symptoms))
).sort();

export function searchByName(query: string): Medicine[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return medicines.filter((m) => m.name.toLowerCase().includes(q));
}

export function searchBySymptoms(symptoms: string[]): Medicine[] {
  if (!symptoms.length) return [];
  const lower = symptoms.map((s) => s.toLowerCase().trim());
  return medicines
    .filter((m) => m.symptoms.some((s) => lower.some((ls) => s.includes(ls) || ls.includes(s))))
    .sort((a, b) => {
      const aMatch = a.symptoms.filter((s) => lower.some((ls) => s.includes(ls) || ls.includes(s))).length;
      const bMatch = b.symptoms.filter((s) => lower.some((ls) => s.includes(ls) || ls.includes(s))).length;
      return bMatch - aMatch;
    });
}

export function checkSeverity(input: string): boolean {
  const lower = input.toLowerCase();
  return severityKeywords.some((kw) => lower.includes(kw));
}
