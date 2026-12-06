import { createFileRoute, Link } from "@tanstack/react-router";
import { useAppState } from "@/hooks/use-app-state";
import { DOCTORS } from "@/lib/doctors";

export const Route = createFileRoute("/patient/")({
  component: Dashboard,
});

function Dashboard() {
  const s = useAppState();
  const upcoming = s.appointments.filter(a => a.patientId === "me" || a.patientName === s.profile.name);
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-brand text-white p-8 shadow-glow relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
        <h1 className="font-display text-3xl font-bold">Welcome back{s.profile.name ? `, ${s.profile.name}` : ""} 👋</h1>
        <p className="opacity-90 mt-1">Get matched to the right specialist in under a minute.</p>
        <Link to="/patient/match" className="inline-block mt-5 px-5 py-2.5 rounded-xl bg-white text-brand-blue-deep font-semibold shadow-soft">
          Start Smart Matching →
        </Link>
      </section>

      <div className="grid md:grid-cols-3 gap-4">
        {[
          { t: "Upcoming", v: upcoming.length, to: "/patient/appointments" },
          { t: "Saved doctors", v: s.saved.length, to: "/patient/saved" },
          { t: "Reports generated", v: s.reports.length, to: "/patient/history" },
        ].map((c) => (
          <Link key={c.t} to={c.to} className="rounded-2xl bg-gradient-card border border-border p-6 shadow-card hover:shadow-glow transition-shadow">
            <div className="text-sm text-muted-foreground">{c.t}</div>
            <div className="text-3xl font-bold mt-1">{c.v}</div>
          </Link>
        ))}
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl font-bold">Top doctors near El Alamein</h2>
          <Link to="/patient/doctors" className="text-sm text-brand-blue-deep font-semibold">See all →</Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {DOCTORS.slice(0, 4).map((d) => (
            <Link key={d.id} to="/patient/doctors/$id" params={{ id: d.id }} className="rounded-2xl bg-gradient-card border border-border p-4 shadow-card hover:shadow-glow transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-gradient-brand grid place-items-center text-white font-bold">{d.name.split(" ").slice(-1)[0][0]}</div>
              <div className="mt-3 font-bold">{d.nameAr}</div>
              <div className="text-xs text-muted-foreground">{d.specialtyAr}</div>
              <div className="mt-2 text-xs flex gap-2"><span>⭐ {d.rating}</span><span>{d.price} EGP</span></div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
