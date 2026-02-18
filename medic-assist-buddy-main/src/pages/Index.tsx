import { Link } from "react-router-dom";
import { Search, MessageCircle, Shield, Pill, ArrowRight, Activity, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import SafetyDisclaimer from "@/components/SafetyDisclaimer";

const features = [
  {
    icon: Search,
    title: "Search Medicines",
    description: "Find OTC medicines by name or browse our curated database.",
    to: "/search",
  },
  {
    icon: MessageCircle,
    title: "Symptom Chatbot",
    description: "Describe your symptoms and get personalized OTC suggestions.",
    to: "/chatbot",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "Built-in severity detection alerts you when to seek emergency care.",
    to: "/search",
  },
];

const stats = [
  { value: "12+", label: "OTC Medicines", icon: Pill },
  { value: "30+", label: "Symptoms Covered", icon: Activity },
  { value: "100%", label: "Free to Use", icon: BookOpen },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-[0.03]" />
        <div className="container relative mx-auto px-4 pb-20 pt-24 md:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground">
              <Pill className="h-4 w-4" />
              Smart OTC Medicine Assistant
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-tight text-foreground md:text-6xl">
              Your Personal{" "}
              <span className="text-gradient">Health Guide</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground md:text-xl">
              Search medicines, describe symptoms, and get safe OTC suggestions — all powered by intelligent matching.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                to="/chatbot"
                className="inline-flex items-center gap-2 rounded-xl gradient-hero px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                Talk to Chatbot
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/search"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-card transition-colors hover:bg-muted"
              >
                <Search className="h-4 w-4" />
                Search Medicines
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border bg-card p-4 text-center shadow-card">
                <stat.icon className="mx-auto h-5 w-5 text-primary" />
                <p className="mt-2 font-display text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-display text-3xl font-bold text-foreground">
            How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-muted-foreground">
            Get medicine suggestions in seconds — safely and for free.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={f.to}
                  className="group block rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-elevated"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary transition-colors group-hover:gradient-hero">
                    <f.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12">
        <div className="container mx-auto max-w-2xl px-4">
          <SafetyDisclaimer />
        </div>
      </section>
    </div>
  );
};

export default Index;
