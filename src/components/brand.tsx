import { Link } from "@tanstack/react-router";
import logo from "@/assets/doctorgo-logo.png";

export function Brand({ size = 40 }: { size?: number }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <img src={logo} alt="DoctorGo" width={size} height={size} className="rounded-xl shadow-soft transition-transform group-hover:scale-105" />
      <div className="leading-none">
        <div className="font-display font-extrabold text-lg tracking-tight">
          <span className="text-brand-blue-deep">Doctor</span>
          <span className="text-brand-green-deep">Go</span>
        </div>
        <div className="text-[10px] text-muted-foreground font-medium">قربنا دكتورك</div>
      </div>
    </Link>
  );
}
