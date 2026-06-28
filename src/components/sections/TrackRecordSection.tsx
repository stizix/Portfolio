import { Card } from "@/components/ui/card";
import { Skull, Pause, Activity, TrendingDown, Trophy, Clock } from "lucide-react";

type Status = "killed" | "paused" | "active";

const ventures = [
  {
    name: "Dropshipping",
    age: "14",
    tag: "E-commerce",
    description:
      "Shopify store selling neon lamps. Plan was organic TikTok outreach. Posted 5 videos, then quit.",
    revenue: 0,
    status: "killed" as Status,
    lesson: "Learned the basics of marketing vocabulary.",
  },
  {
    name: "Trading",
    age: "15",
    tag: "Futures",
    description:
      "Opened a futures account on my mother's ID with a tiny capital. Survived a few months, then got greedy and blew it all.",
    revenue: 0,
    status: "killed" as Status,
    lesson: "Learned what trading actually is. The hard way.",
  },
  {
    name: "NightFind · SPARK · FreeFlix",
    age: "16",
    tag: "AI · B2C",
    description:
      "ChatGPT dropped, so I started a dozen tiny B2C projects. Abandoned every single one the moment an official version shipped.",
    revenue: 0,
    status: "killed" as Status,
    lesson: "I had to become consistent and stop chasing B2C.",
  },
  {
    name: "NLA",
    age: "17",
    tag: "AI Agency",
    description:
      "Registered a SIRET, built an AI chatbot agency. Recruited 4 people in Benin for prospecting — 3 ghosted, 1 tried. Spent on warm-up, did a salon, got zero clients.",
    revenue: 0,
    status: "killed" as Status,
    lesson: "First time I really grinded. Prospecting is brutal.",
  },
  {
    name: "Verdyct V1",
    age: "17",
    tag: "SaaS · Hackathon",
    description:
      "Teamed up with a cofounder and spent our last savings on a Paris hackathon. Finished 4th / 350 engineers at Station F. Built the multi-agent idea validator for 3 months, got a few free users.",
    revenue: 0,
    status: "killed" as Status,
    lesson: "Market too small, product too close to a wrapper.",
  },
  {
    name: "Real-Estate Automation",
    age: "18",
    tag: "Automation",
    description:
      "Panic-pivot to automating outreach for real-estate agencies. Fought the warm-up, got zero replies, quit in a month.",
    revenue: 0,
    status: "killed" as Status,
    lesson: "Cold email with no real edge goes nowhere.",
  },
  {
    name: "Verdyct V2",
    age: "18",
    tag: "B2B · VCs",
    description:
      "Reframed Verdyct as a B2B tool for VCs to screen deals fast. Couldn't get in front of the VCs themselves.",
    revenue: 0,
    status: "killed" as Status,
    lesson: "Hard ICP kills you before the product does.",
  },
  {
    name: "Verdyct V3",
    age: "18",
    tag: "B2B · Customs",
    description:
      "Pointed Verdyct at French customs brokers — less competition, real CBAM tailwind. Got 2–3 replies but nobody to test, and neither of us was fully in.",
    revenue: 0,
    status: "paused" as Status,
    lesson: "A project needs a driver who actually cares.",
  },
  {
    name: "AI Red Teaming + Shotoku",
    age: "18",
    tag: "Skill · CLI",
    description:
      "No service to sell yet. Going deep on AI red teaming, building a name and a community first. On the side, Shotoku — a CLI to govern the critical decisions of AI agents.",
    revenue: 0,
    status: "active" as Status,
    lesson: "This time: build the skill, don't repeat the pattern.",
  },
];

const statusConfig: Record<
  Status,
  { label: string; icon: typeof Skull; className: string; dot: string }
> = {
  killed: {
    label: "Killed",
    icon: Skull,
    className: "text-destructive border-destructive/30 bg-destructive/10",
    dot: "bg-destructive",
  },
  paused: {
    label: "Paused",
    icon: Pause,
    className: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
    dot: "bg-yellow-400",
  },
  active: {
    label: "Building",
    icon: Activity,
    className: "text-secondary border-secondary/40 bg-secondary/10",
    dot: "bg-secondary",
  },
};

const stats = [
  { icon: TrendingDown, label: "Total revenue", value: "€0" },
  { icon: Skull, label: "Ventures buried", value: "8" },
  { icon: Clock, label: "Years in the arena", value: "4" },
  { icon: Trophy, label: "Times I stopped", value: "Never" },
];

export const TrackRecordSection = () => {
  return (
    <section id="track-record" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-destructive/5 to-transparent pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16 opacity-0 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold text-glow mb-4">Track Record</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            No fake numbers. Every venture I&apos;ve started since I was 14, and exactly what it made me:
            nothing — yet. The grind is the asset.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6"></div>
        </div>

        {/* Stat bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 opacity-0 animate-slide-up [animation-delay:100ms]">
          {stats.map((stat) => (
            <Card
              key={stat.label}
              className="p-5 bg-card/50 backdrop-blur-sm border-primary/20 text-center hover:border-primary/40 transition-colors"
            >
              <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold font-mono gradient-text">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                {stat.label}
              </div>
            </Card>
          ))}
        </div>

        {/* Ledger */}
        <div className="space-y-4">
          {ventures.map((v, index) => {
            const cfg = statusConfig[v.status];
            return (
              <Card
                key={v.name}
                className="group p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:box-glow opacity-0 animate-slide-up"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  {/* Age marker */}
                  <div className="flex md:flex-col items-center md:items-start gap-2 md:w-16 shrink-0">
                    <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                      Age
                    </span>
                    <span className="text-3xl font-bold font-mono text-primary leading-none">
                      {v.age}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-foreground">{v.name}</h3>
                      <span className="px-2.5 py-0.5 text-[11px] font-mono bg-muted/50 text-muted-foreground rounded-full border border-primary/10">
                        {v.tag}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-mono rounded-full border ${cfg.className}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}></span>
                        {cfg.label}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {v.description}
                    </p>
                    <p className="text-sm text-foreground/80 italic flex items-start gap-2">
                      <span className="text-primary not-italic font-mono">→</span>
                      {v.lesson}
                    </p>
                  </div>

                  {/* Revenue */}
                  <div className="md:text-right md:w-28 shrink-0 border-t md:border-t-0 md:border-l border-primary/10 pt-3 md:pt-0 md:pl-4">
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      Revenue
                    </div>
                    <div
                      className={`text-2xl font-bold font-mono ${
                        v.revenue > 0 ? "text-secondary" : "text-muted-foreground"
                      }`}
                    >
                      €{v.revenue}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <p className="text-center text-sm text-muted-foreground font-mono mt-12 opacity-0 animate-slide-up">
          // The counter still reads €0. The day it flips is the only one that matters.
        </p>
      </div>
    </section>
  );
};
