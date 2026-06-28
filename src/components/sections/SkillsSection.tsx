import { Card } from "@/components/ui/card";
import { Code, Brain, ShieldAlert, Rocket } from "lucide-react";

const areas = [
  {
    icon: Code,
    title: "Build 0 → 1",
    line: "I take a raw idea to a working product fast. Proven under pressure: 4th out of 350 engineers at a Station F hackathon.",
    tags: ["React", "TypeScript", "Tailwind", "Python", "Django"],
    color: "text-primary",
  },
  {
    icon: Brain,
    title: "AI & Agents",
    line: "LLM apps that actually do something — multi-agent systems and retrieval, not a chatbot wrapped in hype.",
    tags: ["LLMs", "Multi-agent", "RAG", "Qdrant", "Prompt eng."],
    color: "text-secondary",
  },
  {
    icon: ShieldAlert,
    title: "AI Security",
    line: "Where I'm going deep right now: breaking models before someone with worse intentions does.",
    tags: ["Red teaming", "Jailbreaks", "Prompt injection", "Model probing"],
    color: "text-primary",
  },
  {
    icon: Rocket,
    title: "How I operate",
    line: "I learn anything fast, ship under real constraints, and build in public. Four years of failed ventures taught me how to keep going.",
    tags: ["Build in public", "Fast learner", "Ship under constraint"],
    color: "text-secondary",
  },
];

export const SkillsSection = () => {
  return (
    <section className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16 opacity-0 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold text-glow-secondary mb-4">
            What I Bring
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            No fake percentage bars. Here's what I can actually do, and where I'm pushing next.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {areas.map((area, index) => (
            <Card
              key={area.title}
              className="p-7 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:box-glow group opacity-0 animate-slide-up"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:scale-110 transition-transform">
                  <area.icon className={`w-6 h-6 ${area.color}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground">{area.title}</h3>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-5">{area.line}</p>

              <div className="flex flex-wrap gap-2">
                {area.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-mono bg-muted/50 text-foreground rounded-full border border-primary/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground font-mono mt-12 opacity-0 animate-slide-up">
          // Still early. The list gets longer every month.
        </p>
      </div>
    </section>
  );
};
