import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Brand } from "@/components/brand";
import logo from "@/assets/doctorgo-logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DoctorGo — قربنا دكتورك" },
      { name: "description", content: "Find the right doctor faster — smart matching, nearby clinics, and a guided medical intake." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Brand />
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#trust">Why DoctorGo</a>
            <Link to="/portals" className="px-4 py-2 rounded-xl bg-gradient-brand text-white shadow-soft hover:shadow-glow transition-shadow">
              Enter portal
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero pt-32 pb-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-brand-blue/20 blur-3xl animate-float" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-brand-green/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        </div>

        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-brand-blue-deep">
              <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse-ring" />
              Smart medical matching
            </span>
            <h1 dir="rtl" className="mt-5 font-display text-6xl md:text-7xl font-black leading-[1.05]">
              <span className="text-gradient-brand">قربنا دكتورك</span>
            </h1>
            <p className="mt-5 text-lg text-foreground/75 max-w-xl">
              DoctorGo connects you to the right specialist through a guided intake — answer simple questions and get a ranked list of doctors, clinics and hospitals near you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/patient/match" className="px-6 py-3.5 rounded-2xl bg-gradient-brand text-white font-semibold shadow-glow hover:scale-[1.02] transition-transform">
                Start Smart Matching →
              </Link>
              <Link to="/portals" className="px-6 py-3.5 rounded-2xl glass font-semibold text-foreground hover:bg-white">
                Choose your portal
              </Link>
            </div>
            <div className="mt-10 flex gap-8 text-sm">
              <div><div className="text-2xl font-bold text-brand-blue-deep">8+</div><div className="text-muted-foreground">Verified doctors</div></div>
              <div><div className="text-2xl font-bold text-brand-green-deep">12</div><div className="text-muted-foreground">Specialties</div></div>
              <div><div className="text-2xl font-bold text-foreground">24/7</div><div className="text-muted-foreground">Care access</div></div>
            </div>
          </motion.div>

          {/* 3D layered hero card */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative" style={{ perspective: 1200 }}>
            <div className="relative" style={{ transform: "rotateY(-12deg) rotateX(6deg)", transformStyle: "preserve-3d" }}>
              <div className="absolute -inset-8 bg-gradient-brand opacity-30 blur-3xl rounded-full" />
              <div className="relative glass rounded-3xl p-8 shadow-glow border border-white/60">
                <div className="flex items-center gap-3">
                  <img src={logo} alt="" className="w-14 h-14 rounded-2xl" />
                  <div>
                    <div className="font-bold">Smart Match</div>
                    <div className="text-xs text-muted-foreground">Cardiology · 1.2 km</div>
                  </div>
                  <span className="ml-auto text-xs px-2 py-1 rounded-full bg-brand-green/20 text-brand-green-deep font-bold">98%</span>
                </div>
                <div className="mt-5 space-y-2">
                  {["Specialty match for chest pain", "Very close to your location", "Highly rated 4.9★"].map((r) => (
                    <div key={r} className="flex items-center gap-2 text-sm bg-white/70 rounded-xl px-3 py-2">
                      <span className="text-brand-green-deep">✓</span>{r}
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="bg-brand-sky rounded-xl py-2"><div className="font-bold text-brand-blue-deep">450</div>EGP</div>
                  <div className="bg-brand-mint rounded-xl py-2"><div className="font-bold text-brand-green-deep">4</div>queue</div>
                  <div className="bg-amber-100 rounded-xl py-2"><div className="font-bold text-amber-700">4.9★</div>rating</div>
                </div>
              </div>
              <div className="absolute -bottom-8 -left-6 glass rounded-2xl p-4 w-48 shadow-card animate-float" style={{ transform: "translateZ(40px)" }}>
                <div className="text-xs text-muted-foreground">Today's queue</div>
                <div className="text-2xl font-bold text-brand-blue-deep">12 patients</div>
              </div>
              <div className="absolute -top-6 -right-4 glass rounded-2xl p-4 shadow-card animate-float" style={{ transform: "translateZ(60px)", animationDelay: "1s" }}>
                <div className="text-xs text-muted-foreground">Nearby clinics</div>
                <div className="text-xl font-bold text-brand-green-deep">8 open now</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-4xl font-bold">Care, organized around you</h2>
          <p className="mt-3 text-muted-foreground">Three connected experiences — designed for patients, doctors, and front-desk teams.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {[
            { t: "For Patients", d: "Guided intake, smart matching, nearby doctors, and bookings.", to: "/patient", grad: "from-brand-blue/15 to-brand-sky", emoji: "🧑‍⚕️" },
            { t: "For Doctors", d: "Focused queue of incoming patients with specialty-aware summaries.", to: "/doctor", grad: "from-brand-green/15 to-brand-mint", emoji: "🩺" },
            { t: "For Secretariat", d: "Operations console for managing reservations and clinic flow.", to: "/secretariat", grad: "from-amber-200/40 to-orange-100", emoji: "📋" },
          ].map((c) => (
            <Link key={c.t} to={c.to} className={`group rounded-3xl p-8 bg-gradient-to-br ${c.grad} border border-border shadow-card hover:shadow-glow transition-all hover:-translate-y-1`}>
              <div className="text-5xl">{c.emoji}</div>
              <h3 className="mt-5 font-bold text-2xl">{c.t}</h3>
              <p className="mt-2 text-foreground/75">{c.d}</p>
              <div className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-blue-deep group-hover:gap-3 transition-all">Open portal →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 bg-gradient-to-b from-brand-sky/40 to-brand-mint/40">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-center">How DoctorGo works</h2>
          <div className="mt-12 grid md:grid-cols-4 gap-6">
            {[
              { n: "01", t: "Tell us your symptoms", d: "Answer simple guided questions about what you feel." },
              { n: "02", t: "Smart matching", d: "We rank doctors by specialty fit, distance and queue." },
              { n: "03", t: "Book in seconds", d: "Pick your doctor and request your slot instantly." },
              { n: "04", t: "Stay informed", d: "Track queue position and revisit doctors anytime." },
            ].map((s) => (
              <div key={s.n} className="glass rounded-2xl p-6 shadow-card">
                <div className="text-brand-blue-deep font-display font-black text-3xl">{s.n}</div>
                <h3 className="mt-2 font-bold">{s.t}</h3>
                <p className="text-sm text-foreground/70 mt-1">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section id="trust" className="py-24 container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { t: "Verified specialists", d: "Every profile is reviewed before going live." },
            { t: "Specialty-aware reports", d: "Your medical history is summarized for each specialty." },
            { t: "Built for the region", d: "Anchored in El Alamein with Egyptian healthcare context." },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl p-6 bg-gradient-card border border-border shadow-card">
              <div className="w-10 h-10 rounded-xl bg-gradient-brand grid place-items-center text-white font-bold">✓</div>
              <h3 className="mt-4 font-bold">{c.t}</h3>
              <p className="text-sm text-muted-foreground mt-1">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <Brand size={32} />
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} DoctorGo · قربنا دكتورك</p>
        </div>
      </footer>
    </div>
  );
}
