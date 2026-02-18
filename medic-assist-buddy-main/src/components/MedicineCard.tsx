import { Medicine } from "@/data/medicines";
import { Pill, AlertCircle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  medicine: Medicine;
  index?: number;
}

const MedicineCard = ({ medicine, index = 0 }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.3 }}
    className="group rounded-xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-elevated"
  >
    <div className="flex items-start justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
          <Pill className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">{medicine.name}</h3>
          <p className="text-xs text-muted-foreground">{medicine.category}</p>
        </div>
      </div>
      {medicine.isOTC && (
        <span className="flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
          <CheckCircle className="h-3 w-3" /> OTC
        </span>
      )}
    </div>

    <p className="mt-3 text-sm text-muted-foreground">{medicine.description}</p>

    <div className="mt-3">
      <p className="text-xs font-medium text-foreground">Dosage</p>
      <p className="text-xs text-muted-foreground">{medicine.dosage}</p>
    </div>

    <div className="mt-3 flex flex-wrap gap-1.5">
      {medicine.symptoms.map((s) => (
        <span key={s} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground capitalize">
          {s}
        </span>
      ))}
    </div>

    <div className="mt-3 flex items-start gap-1.5">
      <AlertCircle className="mt-0.5 h-3 w-3 shrink-0 text-destructive" />
      <p className="text-xs text-muted-foreground">
        Side effects: {medicine.sideEffects.join(", ")}
      </p>
    </div>
  </motion.div>
);

export default MedicineCard;
