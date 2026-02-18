import { Pill, Activity, Shield, Search, MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { medicines, allSymptoms } from "@/data/medicines";
import SafetyDisclaimer from "@/components/SafetyDisclaimer";

const categories = Array.from(new Set(medicines.map((m) => m.category)));

const DashboardPage = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="mt-2 text-muted-foreground">Overview of your medical assistant</p>
        </motion.div>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Medicines", value: medicines.length, icon: Pill, color: "bg-primary/10 text-primary" },
            { label: "Symptoms Covered", value: allSymptoms.length, icon: Activity, color: "bg-info/10 text-info" },
            { label: "Categories", value: categories.length, icon: Shield, color: "bg-success/10 text-success" },
            { label: "All OTC", value: medicines.filter((m) => m.isOTC).length, icon: Pill, color: "bg-warning/10 text-warning" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border border-border bg-card p-5 shadow-card"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <p className="mt-3 font-display text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            to="/search"
            className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-elevated"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                <Search className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Search Medicines</h3>
                <p className="text-sm text-muted-foreground">Find by name or symptoms</p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/chatbot"
            className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-elevated"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                <MessageCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Symptom Chatbot</h3>
                <p className="text-sm text-muted-foreground">Get personalized suggestions</p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Categories */}
        <div className="mt-8">
          <h2 className="font-display text-xl font-bold text-foreground">Medicine Categories</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span key={cat} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-card">
                {cat}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <SafetyDisclaimer />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
