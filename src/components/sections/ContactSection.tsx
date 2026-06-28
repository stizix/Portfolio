import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare, Send, Github, Linkedin, Twitter, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Champs manquants",
        description: "Veuillez remplir tous les champs avant d'envoyer.",
        variant: "destructive",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Email invalide",
        description: "Veuillez entrer une adresse email valide.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // EmailJS configuration - vous devrez remplacer ces valeurs par vos clés EmailJS
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      // Vérifier que les clés sont configurées
      if (!serviceId || !templateId || !publicKey || 
          serviceId === "YOUR_SERVICE_ID" || 
          templateId === "YOUR_TEMPLATE_ID" || 
          publicKey === "YOUR_PUBLIC_KEY") {
        toast({
          title: "Configuration manquante",
          description: "Les clés EmailJS ne sont pas configurées. Veuillez consulter EMAILJS_SETUP.md pour la configuration.",
          variant: "destructive",
        });
        // Fallback vers mailto si EmailJS n'est pas configuré
        const subject = encodeURIComponent(`Contact from ${formData.name}`);
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
        window.location.href = `mailto:issaprvj@gmail.com?subject=${subject}&body=${body}`;
        setIsSubmitting(false);
        return;
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "issaprvj@gmail.com",
        },
        publicKey
      );

      toast({
        title: "Message envoyé !",
        description: "Votre message a été envoyé avec succès. Je vous répondrai bientôt.",
      });

      // Reset form
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending email:", error);
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite lors de l'envoi. Veuillez réessayer ou m'envoyer un email directement.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section id="contact" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 opacity-0 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold text-glow mb-4">Let&apos;s Build</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Founder, investor, builder or just deeply curious? If you resonate with ambitious ideas, AI and product,
            I&apos;d love to talk.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 opacity-0 animate-slide-up [animation-delay:100ms]">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-primary" />
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Who are you?"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background/50 border-primary/20 focus:border-primary"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background/50 border-primary/20 focus:border-primary"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me who you are, what you're building, or why you wanted to reach out."
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background/50 border-primary/20 focus:border-primary resize-none"
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground box-glow font-semibold"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </Card>

          <div className="space-y-8 opacity-0 animate-slide-up [animation-delay:200ms]">
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:box-glow transition-all">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Mail className="w-6 h-6 text-primary" />
                Direct Contact
              </h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <span className="text-foreground font-semibold">Email</span>
                  <br />
                  <a href="mailto:issaprvj@gmail.com" className="text-primary hover:underline">
                    issaprvj@gmail.com
                  </a>
                </p>
                <p>
                  <span className="text-foreground font-semibold">Location</span>
                  <br />
                  Caen, France · Remote friendly
                </p>
                <p>
                  <span className="text-foreground font-semibold">Availability</span>
                  <br />
                  Open for ambitious collaborations, AI/product experiments & early-stage projects.
                </p>
              </div>
            </Card>

            <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
              <h3 className="text-2xl font-bold mb-6">Follow My Work</h3>
              <p className="text-muted-foreground mb-4">
                I share builds in public, logs of my journey, and behind-the-scenes of projects like Shotoku, Verdyct
                and StarDream.
              </p>
              <div className="flex gap-4">
                <Button
                  size="icon"
                  variant="outline"
                  className="border-primary/20 hover:border-primary hover:bg-primary/10"
                  asChild
                >
                  <a href="https://github.com/stizix" target="_blank" rel="noopener noreferrer">
                    <Github className="w-5 h-5" />
                  </a>
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="border-primary/20 hover:border-primary hover:bg-primary/10"
                  asChild
                >
                  <a href="https://linkedin.com/in/issa-prunier-a18404335" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="border-primary/20 hover:border-primary hover:bg-primary/10"
                  asChild
                >
                  <a href="https://x.com/prunier_issa" target="_blank" rel="noopener noreferrer">
                    <Twitter className="w-5 h-5" />
                  </a>
                </Button>
              </div>
            </Card>

            <div className="text-center p-8 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30">
              <p className="text-2xl font-bold gradient-text mb-2">Ready to build something that actually matters?</p>
              <p className="text-muted-foreground">
                If your idea is bold, weird or just insanely ambitious, my inbox is open.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 text-center text-sm text-muted-foreground">
          <p className="font-mono">© 2026 Issa. Part of the StarDream arc.</p>
        </div>
      </div>
    </section>
  );
};
