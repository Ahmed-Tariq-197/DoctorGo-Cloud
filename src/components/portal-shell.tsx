import { Link, useLocation } from "@tanstack/react-router";
import { Brand } from "./brand";
import type { ReactNode } from "react";

type NavItem = { to: string; label: string; icon?: ReactNode };

export function PortalShell({
  title,
  accent,
  nav,
  children,
}: {
  title: string;
  accent: "blue" | "green" | "amber";
  nav: NavItem[];
  children: ReactNode;
}) {
  const loc = useLocation();
  const accentClass =
    accent === "blue" ? "from-brand-blue/15 to-brand-sky" :
    accent === "green" ? "from-brand-green/15 to-brand-mint" :
    "from-amber-200/40 to-orange-100";
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 glass border-b border-border/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Brand size={36} />
            <span className="hidden md:inline-flex text-xs font-semibold px-2.5 py-1 rounded-full bg-gradient-to-r from-brand-blue/10 to-brand-green/10 text-foreground/80 border border-border">
              {title}
            </span>
          </div>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Exit portal</Link>
        </div>
      </header>
      <div className={`bg-gradient-to-b ${accentClass} border-b border-border/40`}>
        <nav className="container mx-auto px-4 flex gap-1 overflow-x-auto">
          {nav.map((n) => {
            const active = loc.pathname === n.to;
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  active ? "border-primary text-primary" : "border-transparent text-foreground/70 hover:text-foreground"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
