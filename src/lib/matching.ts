import { DOCTORS, type Doctor } from "./doctors";

export type IntakeAnswers = {
  symptomsText: string;
  bodyArea: string;
  duration: "today" | "days" | "weeks" | "months";
  severity: 1 | 2 | 3 | 4 | 5;
  history: string;
  visitedBefore: boolean;
  preferredSpecialty?: string;
  patientLat: number;
  patientLng: number;
  preference: "nearest" | "rated" | "fastest";
};

const SPECIALTY_KEYWORDS: Record<string, string[]> = {
  Cardiology: ["chest", "heart", "palpitation", "pressure", "صدر", "قلب", "ضغط", "خفقان"],
  Pediatrics: ["child", "baby", "infant", "vaccin", "طفل", "رضيع", "تطعيم"],
  Orthopedics: ["knee", "back", "joint", "fracture", "bone", "ركبة", "ظهر", "عظام", "كسر"],
  Dermatology: ["skin", "acne", "rash", "hair", "eczema", "جلد", "حبوب", "شعر", "طفح"],
  "Internal Medicine": ["fatigue", "diabet", "stomach", "weight", "blood", "تعب", "سكر", "معدة"],
  "OB-GYN": ["pregnan", "period", "menstr", "vaginal", "حمل", "دورة", "نساء"],
  Neurology: ["headache", "migraine", "dizziness", "numb", "seizure", "صداع", "دوخة", "تنميل"],
  ENT: ["throat", "ear", "sinus", "hearing", "nose", "أذن", "حنجرة", "أنف", "جيوب"],
};

export const EMERGENCY_KEYWORDS = ["chest pain severe", "stroke", "bleeding", "unconscious", "can't breathe", "نزيف", "إغماء", "شلل"];

function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

export type MatchResult = {
  doctor: Doctor;
  score: number;
  distanceKm: number;
  specialtyScore: number;
  reasons: string[];
};

export function inferSpecialty(text: string): { specialty: string; score: number }[] {
  const t = text.toLowerCase();
  return Object.entries(SPECIALTY_KEYWORDS)
    .map(([specialty, kws]) => {
      const score = kws.reduce((acc, k) => acc + (t.includes(k) ? 1 : 0), 0);
      return { specialty, score };
    })
    .sort((a, b) => b.score - a.score);
}

export function isEmergency(answers: IntakeAnswers) {
  const t = (answers.symptomsText + " " + answers.history).toLowerCase();
  return answers.severity >= 5 || EMERGENCY_KEYWORDS.some(k => t.includes(k));
}

export function rankDoctors(answers: IntakeAnswers): MatchResult[] {
  const inferred = inferSpecialty(answers.symptomsText + " " + answers.bodyArea + " " + answers.history);
  const topSpec = answers.preferredSpecialty || inferred[0]?.specialty;

  return DOCTORS.map((d) => {
    const dist = distanceKm({ lat: answers.patientLat, lng: answers.patientLng }, d);
    const specHit = inferred.find((i) => i.specialty === d.specialty)?.score ?? 0;
    const specMatch = (answers.preferredSpecialty === d.specialty ? 4 : 0) + specHit * 2 + (d.specialty === topSpec ? 3 : 0);

    const distScore = Math.max(0, 10 - dist); // closer is better
    const queueScore = Math.max(0, 8 - d.queue);
    const ratingScore = d.rating * 2;

    const prefBoost =
      answers.preference === "nearest" ? distScore * 1.5 :
      answers.preference === "rated" ? ratingScore * 1.5 :
      queueScore * 1.5;

    const score = specMatch * 4 + distScore + queueScore + ratingScore + prefBoost;

    const reasons: string[] = [];
    if (specMatch > 0) reasons.push(`Specialty match for ${d.specialty.toLowerCase()}`);
    if (dist < 3) reasons.push(`Very close (${dist.toFixed(1)} km)`);
    else reasons.push(`${dist.toFixed(1)} km away`);
    if (d.queue <= 2) reasons.push("Short queue, fast availability");
    if (d.rating >= 4.8) reasons.push(`Highly rated (${d.rating}★)`);

    return { doctor: d, score, distanceKm: dist, specialtyScore: specMatch, reasons };
  })
    .sort((a, b) => b.score - a.score);
}

export function generateReport(historyText: string, specialty: string) {
  const lines = historyText.split(/\n|\.|،/).map(s => s.trim()).filter(Boolean);
  const symptoms = lines.filter(l => /pain|ache|fever|cough|ألم|حمى|تعب/i.test(l));
  const meds = lines.filter(l => /mg|tablet|pill|دواء|قرص/i.test(l));
  const conditions = lines.filter(l => /diabet|hyper|asthma|سكر|ضغط|ربو/i.test(l));

  const focus: Record<string, string> = {
    Cardiology: "Cardiac risk factors, exertional symptoms, prior ECG/echo findings.",
    Pediatrics: "Growth milestones, immunization status, feeding and behavioral history.",
    Orthopedics: "Mechanism of injury, mobility limits, prior imaging and physiotherapy.",
    Dermatology: "Lesion morphology, distribution, triggers and prior topical treatments.",
    "Internal Medicine": "Metabolic profile, chronic disease control, lifestyle factors.",
    "OB-GYN": "Menstrual history, obstetric history, hormonal symptoms.",
    Neurology: "Headache pattern, neurological deficits, seizure or sensory changes.",
    ENT: "Upper airway symptoms, hearing changes, sinus and throat history.",
  };

  return {
    specialty,
    summary: lines.slice(0, 4).join(". ") || "No detailed history provided.",
    symptoms: symptoms.length ? symptoms : ["No explicit symptoms documented."],
    medications: meds.length ? meds : ["No active medications listed."],
    conditions: conditions.length ? conditions : ["No chronic conditions reported."],
    redFlags: lines.filter(l => /severe|sudden|bleed|unconscious|شديد|نزيف|إغماء/i.test(l)),
    specialtyFocus: focus[specialty] || "General clinical review.",
    generatedAt: new Date().toISOString(),
  };
}

export { distanceKm };
