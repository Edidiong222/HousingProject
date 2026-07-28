import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="container-shell grid min-h-[420px] place-items-center py-16">
      <div className="flex items-center gap-3 rounded-full border border-ink/10 bg-porcelain px-5 py-3 text-sm font-semibold text-stone shadow-soft">
        <Loader2 size={18} className="animate-spin text-bronzeDark" />
        Loading Hearthlane
      </div>
    </div>
  );
}
