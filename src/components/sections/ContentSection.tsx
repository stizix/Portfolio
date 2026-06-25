import { Card } from "@/components/ui/card";
import { Youtube, Instagram, Globe, Github, Linkedin, Twitter } from "lucide-react";

const socialPlatforms = [
  {
    platform: "YouTube",
    handle: "ISSA",
    description: "Vlogs and thoughts",
    followers: "Not yet",
    icon: Youtube,
    color: "text-red-500",
    link: "https://youtube.com/@ISSA-rq7zv",
  },
  {
    platform: "Instagram",
    handle: "issa.prnr",
    description: "Daily dev life, project showcases & tech tips",
    followers: "Not yet(like 400)",
    icon: Instagram,
    color: "text-pink-500",
    link: "https://www.instagram.com/issa.prnr/",
  },
  {
    platform: "TikTok",
    handle: "@issa250108",
    description: "Idk yet",
    followers: "Not yet",
    icon: Globe,
    color: "text-cyan-500",
    link: "https://tiktok.com/@issa250108",
  },
  {
    platform: "GitHub",
    handle: "@stizix",
    description: "Open source projects & code repositories",
    followers: "I'm not even active",
    icon: Github,
    color: "text-gray-400",
    link: "https://github.com/stizix",
  },
  {
    platform: "LinkedIn",
    handle: "Issa Prunier",
    description: "Professional insights & industry updates",
    followers: "450",
    icon: Linkedin,
    color: "text-blue-500",
    link: "https://linkedin.com/in/issa-prunier-a18404335",
  },
  {
    platform: "Twitter/X",
    handle: "@prunier_issa",
    description: "Building in public, AI/cyber takes & honest logs — my main feed",
    followers: "Building it",
    icon: Twitter,
    color: "text-sky-400",
    link: "https://x.com/prunier_issa",
  },
];

export const ContentSection = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 opacity-0 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold text-glow mb-4">
            Follow the Journey
          </h2>
          <p className="text-xl text-muted-foreground">
            Connect with me across platforms where I share insights, projects & more.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialPlatforms.map((social, index) => (
            <a
              key={social.platform}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Card
                className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:box-glow hover:-translate-y-2 group opacity-0 animate-slide-up cursor-pointer h-full"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:scale-110 group-hover:rotate-6 transition-all">
                    <social.icon className={`w-7 h-7 ${social.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="mb-3">
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-1">
                        {social.platform}
                      </h3>
                      <p className="text-sm font-mono text-secondary">
                        {social.handle}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      {social.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-primary">
                        {social.followers}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        followers
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
