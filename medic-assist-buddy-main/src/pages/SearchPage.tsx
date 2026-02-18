import { useState, useMemo } from "react";
import { Search, Filter } from "lucide-react";
import { motion } from "framer-motion";
import { medicines, searchByName, searchBySymptoms, allSymptoms } from "@/data/medicines";
import MedicineCard from "@/components/MedicineCard";
import SafetyDisclaimer from "@/components/SafetyDisclaimer";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<"name" | "symptom">("name");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const results = useMemo(() => {
    if (mode === "name") return query ? searchByName(query) : medicines;
    return selectedSymptoms.length ? searchBySymptoms(selectedSymptoms) : medicines;
  }, [query, mode, selectedSymptoms]);

  const toggleSymptom = (s: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground">Search Medicines</h1>
          <p className="mt-2 text-muted-foreground">Find OTC medicines by name or symptoms</p>
        </motion.div>

        {/* Mode Toggle */}
        <div className="mt-6 flex gap-2">
          <button
            onClick={() => setMode("name")}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              mode === "name"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-muted"
            }`}
          >
            <Search className="h-4 w-4" /> By Name
          </button>
          <button
            onClick={() => setMode("symptom")}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              mode === "symptom"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-muted"
            }`}
          >
            <Filter className="h-4 w-4" /> By Symptoms
          </button>
        </div>

        {/* Search Input */}
        {mode === "name" && (
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by medicine name..."
              className="w-full rounded-xl border border-input bg-card py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
            />
          </div>
        )}

        {/* Symptom Chips */}
        {mode === "symptom" && (
          <div className="mt-4 flex flex-wrap gap-2">
            {allSymptoms.map((s) => (
              <button
                key={s}
                onClick={() => toggleSymptom(s)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                  selectedSymptoms.includes(s)
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-muted"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((med, i) => (
            <MedicineCard key={med.id} medicine={med} index={i} />
          ))}
        </div>
        {results.length === 0 && (
          <div className="mt-12 text-center text-muted-foreground">
            No medicines found. Try different search terms.
          </div>
        )}

        <div className="mt-8">
          <SafetyDisclaimer />
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
