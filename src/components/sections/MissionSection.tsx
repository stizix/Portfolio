import { Card } from "@/components/ui/card";
import { Target, Eye, Zap } from "lucide-react";

export const MissionSection = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 opacity-0 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold text-glow mb-4">Mission & Vision</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Mission */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:box-glow group opacity-0 animate-slide-up [animation-delay:100ms]">
            <div className="mb-6 p-4 rounded-full bg-primary/10 w-fit group-hover:scale-110 transition-transform">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">Why I Build</h3>
            <p className="text-muted-foreground leading-relaxed">
            I’m here to create a real impact, build worlds, and gain the power to turn any vision into reality, while pulling thousands of people upward with me. Call it ambitious if you want. I call it becoming a legend.
            </p>
          </Card>

          {/* Vision */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-secondary/20 hover:border-secondary/50 transition-all duration-300 hover:box-glow group opacity-0 animate-slide-up [animation-delay:200ms]">
            <div className="mb-6 p-4 rounded-full bg-secondary/10 w-fit group-hover:scale-110 transition-transform">
              <Eye className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">What I’m Creating</h3>
            <p className="text-muted-foreground leading-relaxed">
              I’m working on a lot at once . SaaS, content, university, training. I’m the kind of person who carries a whole universe of ideas and dreams. At the moment, I’m (almost) fully focused on VERDYCT : a SaaS with the potential to grow into a billion-dollar platform.
            </p>
          </Card>

          {/* Impact */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:box-glow group opacity-0 animate-slide-up [animation-delay:300ms]">
            <div className="mb-6 p-4 rounded-full bg-primary/10 w-fit group-hover:scale-110 transition-transform">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">How I Think</h3>
            <p className="text-muted-foreground leading-relaxed">
              I genuinely believe anyone can build anything. I don’t believe in “luck,” or in the idea that dreams are reserved for a chosen few. Most people give up because the world teaches them to shrink. I refused.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};
