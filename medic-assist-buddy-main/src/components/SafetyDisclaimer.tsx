import { AlertTriangle } from "lucide-react";

const SafetyDisclaimer = () => (
  <div className="rounded-lg border border-warning/30 bg-warning/5 p-4">
    <div className="flex items-start gap-3">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
      <div>
        <p className="text-sm font-semibold text-foreground">Medical Disclaimer</p>
        <p className="mt-1 text-xs text-muted-foreground">
          This platform provides general health information only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider.
        </p>
      </div>
    </div>
  </div>
);

export default SafetyDisclaimer;
