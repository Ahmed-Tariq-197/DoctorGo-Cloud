import { useEffect, useState } from "react";
import { load, type AppState } from "@/lib/store";

export function useAppState() {
  const [state, setState] = useState<AppState>(() => load());
  useEffect(() => {
    const onUpdate = () => setState(load());
    window.addEventListener("doctorgo:update", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("doctorgo:update", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);
  return state;
}
