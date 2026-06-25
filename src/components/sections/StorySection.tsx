import { Card } from "@/components/ui/card";

const storyArcs = [
  {
    year: "Middle School",
    title: "First Hustles & First Lines of Code",
    description:
      "Tried my first business with dropshipping and started teaching myself programming. I realised I didn’t just want to consume the internet – I wanted to build it.",
  },
  {
    year: "High School –First and Second Year",
    title: "Markets, Risk & Business Basics",
    description:
      "Experimented with trading and learned my first real lessons about risk, money, and how business actually works. It wasn’t a win on paper, but it rewired how I see value.",
  },
  {
    year: "High School – Final Year",
    title: "AI Agency, Stage & Self-Discovery",
    description:
      "Built an AI agency with a three-person team, worked with clients, and pitched at the CSP Summit. At the same time, I pushed myself with public speaking contests, sports and chess to sharpen both my mind and presence.",
  },
  {
    year: "2025",
    title: "SaaS Era & First Hackathon",
    description:
      "Started launching multiple SaaS projects and went all-in on product. I became a finalist at my first AI hackathon out of 350 participants, proving to myself that I belong in the arena.",
  },
  {
    year: "2026",
    title: "The Skill Era",
    description:
      "Stopped chasing quick wins and pivots. Went deep on AI security and red teaming, started building a name and a community, and began shipping Shotoku with Julius. Less hype, more craft.",
  },
  {
    year: "Next",
    title: " The Bigger Picture",
    description:
      "I don't know where I'll be, but I know it'll be incredible.",
  },
];


export const StorySection = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 opacity-0 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold text-glow mb-4">
            My Journey
          </h2>
          <p className="text-xl text-muted-foreground">
            Every arc tells a story. Here's mine.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6"></div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-secondary to-primary hidden md:block"></div>

          <div className="space-y-12">
            {storyArcs.map((arc, index) => (
              <div
                key={arc.year}
                className={`flex items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } opacity-0 animate-slide-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className={`flex-1 p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:box-glow ${
                  index % 2 === 0 ? "md:text-right" : "md:text-left"
                }`}>
                  <div className="space-y-2">
                    <div className={`inline-block px-4 py-1 bg-primary/20 rounded-full ${
                      index % 2 === 0 ? "md:float-right" : "md:float-left"
                    }`}>
                      <span className="text-primary font-bold font-mono">{arc.year}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground clear-both pt-2">
                      {arc.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {arc.description}
                    </p>
                  </div>
                </Card>

                <div className="hidden md:block relative">
                  <div className="w-6 h-6 rounded-full bg-primary animate-pulse-glow"></div>
                </div>

                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
