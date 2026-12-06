import type { Doctor } from "@/lib/doctors";
import { Link } from "@tanstack/react-router";
import { update, uid } from "@/lib/store";
import { useAppState } from "@/hooks/use-app-state";
import { toast } from "sonner";

export function DoctorCard({ doctor, reasons, distance }: { doctor: Doctor; reasons?: string[]; distance?: number }) {
  const state = useAppState();
  const saved = state.saved.includes(doctor.id);

  const toggleSave = () => {
    update((s) => ({ ...s, saved: saved ? s.saved.filter((x) => x !== doctor.id) : [...s.saved, doctor.id] }));
    toast.success(saved ? "Removed from saved" : "Doctor saved");
  };

  const book = () => {
    update((s) => ({
      ...s,
      appointments: [
        { id: uid(), doctorId: doctor.id, patientId: "me", patientName: s.profile.name || "Patient", status: "pending", createdAt: new Date().toISOString(), note: "Booked from match results" },
        ...s.appointments,
      ],
    }));
    toast.success(`Appointment requested with ${doctor.name}`);
  };

  return (
    <div className="rounded-2xl bg-gradient-card border border-border shadow-card p-5 hover:shadow-glow transition-all">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-brand text-white grid place-items-center font-bold text-lg shadow-soft">
          {doctor.name.split(" ").slice(-1)[0][0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-foreground">{doctor.nameAr}</h3>
              <p className="text-sm text-muted-foreground">{doctor.name} · {doctor.specialty}</p>
            </div>
            <button onClick={toggleSave} className="text-xl leading-none" aria-label="save">
              {saved ? "❤️" : "🤍"}
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-1">{doctor.facilityAr}</p>

          <div className="flex flex-wrap gap-2 mt-3 text-xs">
            <span className="px-2 py-1 rounded-full bg-brand-sky text-brand-blue-deep font-medium">⭐ {doctor.rating}</span>
            <span className="px-2 py-1 rounded-full bg-brand-mint text-brand-green-deep font-medium">{doctor.price} EGP</span>
            <span className="px-2 py-1 rounded-full bg-muted text-muted-foreground font-medium">Queue {doctor.queue}</span>
            {typeof distance === "number" && <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-800 font-medium">{distance.toFixed(1)} km</span>}
          </div>

          {reasons && reasons.length > 0 && (
            <ul className="mt-3 space-y-1">
              {reasons.slice(0, 3).map((r) => (
                <li key={r} className="text-xs text-foreground/80 flex gap-1.5"><span className="text-brand-green-deep">✓</span>{r}</li>
              ))}
            </ul>
          )}

          <div className="flex gap-2 mt-4">
            <button onClick={book} className="flex-1 px-3 py-2 rounded-lg bg-gradient-brand text-white text-sm font-semibold shadow-soft hover:shadow-glow transition-shadow">
              Book appointment
            </button>
            <Link to="/patient/doctors/$id" params={{ id: doctor.id }} className="px-3 py-2 rounded-lg border border-border text-sm font-medium hover:bg-muted">
              Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
