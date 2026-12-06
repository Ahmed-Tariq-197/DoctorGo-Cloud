import { createFileRoute, Link } from "@tanstack/react-router";
import { Brand } from "@/components/brand";

export const Route = createFileRoute("/portals")({
  head: () => ({ meta: [{ title: "Choose your portal — DoctorGo" }] }),
  component: Portals,
});

function Portals() {
  const items = [
    { to: "/patient", title: "Patient Portal", desc: "Smart matching, history, bookings, saved doctors.", grad: "from-brand-blue/20 to-brand-sky", emoji: "🧑‍⚕️" },
    { to: "/doctor", title: "Doctor Portal", desc: "Incoming patients with specialty-aware summaries.", grad: "from-brand-green/20 to-brand-mint", emoji: "🩺" },
    { to: "/secretariat", title: "Secretariat Portal", desc: "Queue management and reservation control.", grad: "from-amber-200/50 to-orange-100", emoji: "📋" },
  ];
  return (
    <div className="min-h-screen bg-gradient-hero">
      <header className="container mx-auto px-4 py-6"><Brand /></header>
      <div className="container mx-auto px-4 py-10">
        <h1 className="font-display text-5xl font-black text-center">Choose your portal</h1>
        <p className="text-center text-muted-foreground mt-2">Each portal is designed around its role.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
          {items.map((i) => (
            <Link key={i.to} to={i.to} className={`rounded-3xl p-8 bg-gradient-to-br ${i.grad} border border-border shadow-card hover:shadow-glow hover:-translate-y-1 transition-all`}>
              <div className="text-5xl">{i.emoji}</div>
              <h2 className="mt-4 font-bold text-2xl">{i.title}</h2>
              <p className="mt-2 text-foreground/75">{i.desc}</p>
              <div className="mt-6 font-semibold text-brand-blue-deep">Enter →</div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10"><Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Back to landing</Link></div>
      </div>
    </div>
  );
}
