import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export const HeroSection = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText = "Building the future, one line at a time.";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="max-w-5xl mx-auto text-center space-y-8 opacity-0 animate-fade-in">
        <div className="space-y-4">
          <div className="inline-block">
            <h2 className="text-sm md:text-base font-mono text-secondary uppercase tracking-[0.3em] mb-4">
              // DEVELOPER · CREATOR · INNOVATOR
            </h2>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold gradient-text leading-tight">ISSA </h1>

          <div className="h-16 flex items-center justify-center">
            <p className="text-xl md:text-2xl text-muted-foreground font-mono">
              {displayText}
              <span className="animate-pulse">|</span>
            </p>
          </div>
        </div>

        <div className="flex gap-8 justify-center items-center pt-8 font-mono text-lg">
          <a 
            href="#projects" 
            className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-300"
          >
            <span className="text-primary text-2xl group-hover:animate-pulse">&gt;</span>
            <span className="relative">
              <span className="group-hover:text-glow">view_projects()</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </span>
          </a>
          
          <span className="text-primary/30">|</span>
          
          <a 
            href="#contact" 
            className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-300"
          >
            <span className="text-primary text-2xl group-hover:animate-pulse">&gt;</span>
            <span className="relative">
              <span className="group-hover:text-glow">start_conversation()</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </span>
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-primary" />
        </div>
      </div>
    </section>
  );
};
