import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import avatar from "@/assets/avatar.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-14 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] flex-shrink-0 overflow-hidden rounded-full">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 blur-2xl" />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-secondary/15 to-accent/20 border border-primary/20" />
            <img
              src={avatar}
              alt="Photo de profil de Matthieu Graziani"
              className="relative w-full h-full object-cover object-top scale-125 drop-shadow-[0_10px_30px_hsl(var(--primary)/0.3)]"
            />
          </div>

          <div className="flex-1 text-center md:text-left space-y-6">
            <div className="inline-block">
              <div className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary">
                AI & Python Developer · Data Science
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Concevoir des solutions intelligentes à partir des données
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground">
              Je développe des projets concrets en intelligence artificielle, Machine Learning,
              Computer Vision et Data Engineering, de la préparation des données au déploiement
              d'applications.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-2">
              <Button variant="hero" size="lg" asChild>
                <a href="mailto:matthieu.graziani007@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Me contacter
                </a>
              </Button>
              <Button variant="outline" size="lg" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
                Voir mes projets
              </Button>
            </div>

            <div className="flex gap-6 justify-center md:justify-start pt-4">
              <a href="https://github.com/matthieugraziani" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-6 w-6" />
              </a>
              <a href="https://www.linkedin.com/in/matthieu-graziani-4190b526b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
};

export default Hero;
