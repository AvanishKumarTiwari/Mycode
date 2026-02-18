import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, AlertTriangle, Pill } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { searchBySymptoms, checkSeverity, allSymptoms, Medicine } from "@/data/medicines";
import MedicineCard from "@/components/MedicineCard";
import SafetyDisclaimer from "@/components/SafetyDisclaimer";

interface Message {
  id: string;
  role: "user" | "bot";
  content: string;
  medicines?: Medicine[];
  isSevere?: boolean;
}

const greetingMessage: Message = {
  id: "greeting",
  role: "bot",
  content:
    "Hi! I'm your MediCare assistant. Tell me your symptoms and I'll suggest safe OTC medicines. You can say something like \"I have a headache and fever\".",
};

const ChatbotPage = () => {
  const [messages, setMessages] = useState<Message[]>([greetingMessage]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Check severity
    if (checkSeverity(text)) {
      const severeMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content:
          "⚠️ Based on your symptoms, this could be a medical emergency. Please visit the nearest hospital or call emergency services immediately. Do NOT rely on OTC medication.",
        isSevere: true,
      };
      setTimeout(() => setMessages((prev) => [...prev, severeMsg]), 500);
      return;
    }

    // Extract symptom keywords
    const words = text.toLowerCase().replace(/[^a-z\s]/g, "").split(/\s+/);
    const matched = allSymptoms.filter((s) =>
      words.some((w) => s.includes(w) || w.includes(s))
    );

    setTimeout(() => {
      if (matched.length === 0) {
        const noMatch: Message = {
          id: (Date.now() + 1).toString(),
          role: "bot",
          content:
            "I couldn't identify specific symptoms. Try describing them differently, for example: \"headache\", \"fever\", \"cough\", \"allergy\", etc.",
        };
        setMessages((prev) => [...prev, noMatch]);
      } else {
        const results = searchBySymptoms(matched);
        const botMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: "bot",
          content: `I found ${results.length} medicine${results.length !== 1 ? "s" : ""} that may help with: ${matched.join(", ")}`,
          medicines: results.slice(0, 4),
        };
        setMessages((prev) => [...prev, botMsg]);
      }
    }, 600);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <div className="container mx-auto flex max-w-3xl flex-1 flex-col px-4 py-6">
        <div className="mb-4">
          <h1 className="font-display text-2xl font-bold text-foreground">Symptom Chatbot</h1>
          <p className="text-sm text-muted-foreground">Describe your symptoms for OTC suggestions</p>
        </div>

        {/* Chat Area */}
        <div className="flex-1 space-y-4 overflow-y-auto rounded-xl border border-border bg-muted/20 p-4">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
              >
                {msg.role === "bot" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                    msg.role === "user"
                      ? "gradient-hero text-primary-foreground"
                      : msg.isSevere
                      ? "border border-destructive/30 bg-destructive/5 text-foreground"
                      : "bg-card text-foreground shadow-card"
                  }`}
                >
                  {msg.isSevere && (
                    <div className="mb-2 flex items-center gap-2 text-destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <span className="text-xs font-semibold">Emergency Alert</span>
                    </div>
                  )}
                  <p>{msg.content}</p>
                  {msg.medicines && msg.medicines.length > 0 && (
                    <div className="mt-3 space-y-3">
                      {msg.medicines.map((med, i) => (
                        <div key={med.id} className="rounded-lg border border-border bg-muted/50 p-3">
                          <div className="flex items-center gap-2">
                            <Pill className="h-3.5 w-3.5 text-primary" />
                            <span className="text-sm font-semibold">{med.name}</span>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">{med.dosage}</p>
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {med.symptoms.map((s) => (
                              <span key={s} className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground capitalize">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {msg.role === "user" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        {/* Quick Symptoms */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["headache", "fever", "cough", "allergy", "stomach pain"].map((s) => (
            <button
              key={s}
              onClick={() => setInput((prev) => (prev ? `${prev}, ${s}` : s))}
              className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground capitalize hover:bg-muted transition-colors"
            >
              + {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Describe your symptoms..."
            className="flex-1 rounded-xl border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="flex items-center gap-2 rounded-xl gradient-hero px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4">
          <SafetyDisclaimer />
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;
