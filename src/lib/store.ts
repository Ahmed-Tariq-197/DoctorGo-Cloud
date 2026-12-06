// Lightweight persistence layer (localStorage) used as the app's data backbone.
// All writes go through these helpers so any future server-fn swap is trivial.

const KEY = "doctorgo:v1";

type Profile = { name: string; age?: number; gender?: string; phone?: string; city?: string };

export type Appointment = {
  id: string;
  doctorId: string;
  patientName: string;
  patientId: string;
  status: "pending" | "accepted" | "rejected" | "in-queue" | "completed";
  createdAt: string;
  note?: string;
  reportSummary?: string;
};

export type AppState = {
  profile: Profile;
  history: string;
  saved: string[];
  appointments: Appointment[];
  reports: { id: string; specialty: string; payload: any; createdAt: string }[];
};

const DEFAULT: AppState = {
  profile: { name: "" },
  history: "",
  saved: [],
  appointments: [
    { id: "a1", doctorId: "d1", patientName: "محمد علي", patientId: "p100", status: "pending", createdAt: new Date().toISOString(), note: "Chest discomfort during exertion." },
    { id: "a2", doctorId: "d2", patientName: "سارة أحمد", patientId: "p101", status: "in-queue", createdAt: new Date().toISOString(), note: "Child fever 39°." },
    { id: "a3", doctorId: "d3", patientName: "أحمد ممدوح", patientId: "p102", status: "accepted", createdAt: new Date().toISOString(), note: "Knee pain after football." },
    { id: "a4", doctorId: "d1", patientName: "ليلى حسن", patientId: "p103", status: "pending", createdAt: new Date().toISOString(), note: "Palpitations at night." },
  ],
  reports: [],
};

export function load(): AppState {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT;
    return { ...DEFAULT, ...JSON.parse(raw) };
  } catch {
    return DEFAULT;
  }
}

export function save(state: AppState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent("doctorgo:update"));
}

export function update(mutator: (s: AppState) => AppState) {
  const next = mutator(load());
  save(next);
  return next;
}

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}
