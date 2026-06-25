import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    name: "Shotoku",
    description: "A CLI that governs the critical decisions of your AI agents — so the important calls don't get made in the dark. Building it with Julius.",
    tech: ["CLI", "LLMs", "Agents", "TypeScript"],
    gradient: "from-primary to-secondary",
    status: "Building",
    github: undefined,
    website: undefined,
  },
  {
    name: "AI Red Teaming",
    description: "Going deep on AI security — probing, breaking and stress-testing models. No service for sale yet. Building the skill, the name and the community first.",
    tech: ["AI Security", "Red Teaming", "Research"],
    gradient: "from-secondary to-primary",
    status: "In progress",
    github: undefined,
    website: undefined,
  },
  {
    name: "Verdyct",
    description: "A multi-agent intelligence that pressure-tests startup ideas with real market signals. Three lives so far — currently paused, lessons banked.",
    tech: ["Qdrant", "LLMs", "Multi-agent", "ML"],
    gradient: "from-primary via-secondary to-primary",
    status: "Paused",
    github: undefined,
    website: undefined,
  },
  {
    name: "StarDream",
    description: "The long game. You'll understand soon.",
    tech: [],
    gradient: "from-primary via-secondary to-primary",
    status: "Vision",
    github: undefined,
    website: undefined,
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 opacity-0 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold text-glow mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Innovation meets execution. Here are some of my latest creations.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.name}
              className="group p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:box-glow overflow-hidden relative opacity-0 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-2xl font-bold text-foreground">{project.name}</h3>
                      {project.status && (
                        <span className="px-2.5 py-0.5 text-[11px] font-mono rounded-full border border-primary/20 bg-muted/50 text-muted-foreground whitespace-nowrap">
                          {project.status}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {project.github && (
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="hover:bg-primary/20 hover:text-primary"
                          asChild
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} GitHub`}>
                            <Github className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                      {project.website && (
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="hover:bg-primary/20 hover:text-primary"
                          asChild
                        >
                          <a href={project.website} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} Website`}>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                  <div className="h-0.5 w-12 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono bg-muted/50 text-foreground rounded-full border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
