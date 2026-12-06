export type Doctor = {
  id: string;
  name: string;
  nameAr: string;
  specialty: string;
  specialtyAr: string;
  subSpecialty?: string;
  lat: number;
  lng: number;
  price: number;
  rating: number;
  reviews: number;
  queue: number;
  available: boolean;
  facility: string;
  facilityAr: string;
  phone: string;
  bio: string;
  symptoms: string[];
};

// Anchor: AIU El Alamein 30.8168, 28.9379
export const AIU = { lat: 30.8168, lng: 28.9379 };

export const DOCTORS: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Ahmed Hassan",
    nameAr: "د. أحمد حسن",
    specialty: "Cardiology",
    specialtyAr: "أمراض القلب",
    subSpecialty: "Interventional",
    lat: 30.8202, lng: 28.9421,
    price: 450, rating: 4.9, reviews: 312, queue: 4, available: true,
    facility: "AIU Medical Center", facilityAr: "المركز الطبي بجامعة العلمين",
    phone: "+201001234501",
    bio: "Senior interventional cardiologist with 18 years of experience.",
    symptoms: ["chest pain", "palpitations", "shortness of breath", "high blood pressure", "ألم صدر", "خفقان"],
  },
  {
    id: "d2",
    name: "Dr. Mona Saleh",
    nameAr: "د. منى صالح",
    specialty: "Pediatrics",
    specialtyAr: "طب الأطفال",
    lat: 30.8129, lng: 28.9305,
    price: 300, rating: 4.8, reviews: 421, queue: 2, available: true,
    facility: "Alamein Family Clinic", facilityAr: "عيادة العلمين للأسرة",
    phone: "+201001234502",
    bio: "Pediatrician focusing on neonatal and childhood development.",
    symptoms: ["fever child", "cough", "vaccination", "rash", "حمى أطفال", "كحة"],
  },
  {
    id: "d3",
    name: "Dr. Karim Naguib",
    nameAr: "د. كريم نجيب",
    specialty: "Orthopedics",
    specialtyAr: "العظام",
    subSpecialty: "Sports injuries",
    lat: 30.8255, lng: 28.9510,
    price: 400, rating: 4.7, reviews: 198, queue: 6, available: true,
    facility: "North Coast Orthopedic Hospital", facilityAr: "مستشفى الساحل لجراحة العظام",
    phone: "+201001234503",
    bio: "Sports orthopedic surgeon, knee and shoulder specialist.",
    symptoms: ["knee pain", "back pain", "fracture", "joint pain", "ألم ركبة", "ألم ظهر"],
  },
  {
    id: "d4",
    name: "Dr. Salma Youssef",
    nameAr: "د. سلمى يوسف",
    specialty: "Dermatology",
    specialtyAr: "الجلدية",
    lat: 30.8101, lng: 28.9420,
    price: 350, rating: 4.9, reviews: 540, queue: 3, available: true,
    facility: "Glow Dermatology Clinic", facilityAr: "عيادة جلو للجلدية",
    phone: "+201001234504",
    bio: "Cosmetic and medical dermatologist.",
    symptoms: ["acne", "rash", "hair loss", "eczema", "حبوب", "تساقط شعر"],
  },
  {
    id: "d5",
    name: "Dr. Omar Fathy",
    nameAr: "د. عمر فتحي",
    specialty: "Internal Medicine",
    specialtyAr: "الباطنة",
    lat: 30.8190, lng: 28.9355,
    price: 320, rating: 4.6, reviews: 276, queue: 5, available: true,
    facility: "Alamein International Hospital", facilityAr: "مستشفى العلمين الدولي",
    phone: "+201001234505",
    bio: "Internal medicine consultant for diabetes and hypertension.",
    symptoms: ["fatigue", "diabetes", "stomach pain", "weight loss", "تعب", "سكر"],
  },
  {
    id: "d6",
    name: "Dr. Layla Ibrahim",
    nameAr: "د. ليلى إبراهيم",
    specialty: "OB-GYN",
    specialtyAr: "النساء والتوليد",
    lat: 30.8050, lng: 28.9280,
    price: 500, rating: 4.9, reviews: 389, queue: 4, available: true,
    facility: "Mariam Women's Center", facilityAr: "مركز مريم للنساء",
    phone: "+201001234506",
    bio: "OB-GYN with focus on high-risk pregnancies.",
    symptoms: ["pregnancy", "menstrual pain", "irregular periods", "ألم دورة", "حمل"],
  },
  {
    id: "d7",
    name: "Dr. Tarek Mostafa",
    nameAr: "د. طارق مصطفى",
    specialty: "Neurology",
    specialtyAr: "المخ والأعصاب",
    lat: 30.8230, lng: 28.9460,
    price: 480, rating: 4.8, reviews: 220, queue: 3, available: true,
    facility: "Neurolife Clinic", facilityAr: "عيادة نيوروليف",
    phone: "+201001234507",
    bio: "Neurologist specializing in headache and epilepsy.",
    symptoms: ["headache", "migraine", "dizziness", "numbness", "صداع", "دوخة"],
  },
  {
    id: "d8",
    name: "Dr. Hana Abdelrahman",
    nameAr: "د. هناء عبدالرحمن",
    specialty: "ENT",
    specialtyAr: "الأنف والأذن والحنجرة",
    lat: 30.8160, lng: 28.9310,
    price: 320, rating: 4.7, reviews: 165, queue: 1, available: true,
    facility: "Sahel ENT Center", facilityAr: "مركز الساحل للأنف والأذن",
    phone: "+201001234508",
    bio: "ENT consultant — sinus, ear and throat care.",
    symptoms: ["sore throat", "ear pain", "sinus", "hearing loss", "ألم أذن", "التهاب جيوب"],
  },
];

export const SPECIALTIES = Array.from(new Set(DOCTORS.map(d => d.specialty)));
