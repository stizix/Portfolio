import { Card } from "@/components/ui/card";
import { Code, Palette, Zap, Database, Brain, Rocket } from "lucide-react";

const skills = [
  {
    icon: Brain,
    name: "Fast Learning",
    level: 95,
    label: "Expert",
    color: "text-primary",
  },
  {
    icon: Zap,
    name: "Rapid Prototyping",
    level: 93,
    label: "Expert",
    color: "text-secondary",
  },
  {
    icon: Rocket,
    name: "Entrepreneurial Mindset",
    level: 90,
    label: "Advanced",
    color: "text-primary",
  },
  {
    icon: Palette,
    name: "Creative Direction",
    level: 85,
    label: "Advanced",
    color: "text-secondary",
  },
  {
    icon: Code,
    name: "Product Building",
    level: 88,
    label: "Expert",
    color: "text-primary",
  },
  {
    icon: Database,
    name: "Systems Thinking",
    level: 91,
    label: "Expert",
    color: "text-secondary",
  },
];


export const SkillsSection = () => {
  return (
    <section className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 opacity-0 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold text-glow-secondary mb-4">
            Skills & Superpowers
          </h2>
          <p className="text-xl text-muted-foreground">
            Mastery through continuous learning and practice.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <Card
              key={skill.name}
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:box-glow group opacity-0 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:scale-110 transition-transform">
                  <skill.icon className={`w-6 h-6 ${skill.color}`} />
                </div>
                <h3 className="text-lg font-bold text-foreground">{skill.name}</h3>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Level</span>
                  <span className="font-semibold text-primary">{skill.label}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${skill.level}%`,
                      animationDelay: `${index * 100}ms`,
                    }}
                  ></div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="inline-block p-8 bg-card/50 backdrop-blur-sm border-primary/20 opacity-0 animate-slide-up [animation-delay:400ms]">
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              Always Learning, Always Growing
            </h3>
            <p className="text-muted-foreground max-w-2xl">
              World evolves rapidly, and so do I. 
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};
