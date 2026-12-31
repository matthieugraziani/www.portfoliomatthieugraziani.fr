import { Button } from "@/components/ui/button";
import { Github, Linkedin, ArrowDown, ArrowUpRight } from "lucide-react";
import avatar from "@/assets/avatar.png";

const Hero = () => {
  return (
    <section aria-labelledby="intro-title" className="page-width border-b border-border py-14 md:py-24">
      <div className="grid items-center gap-12 md:grid-cols-[1fr_240px] lg:grid-cols-[1fr_280px]">
        <div>
          <p className="section-label mb-5">Données & santé</p>
          <h1 id="intro-title" className="text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">Matthieu Graziani</h1>
          <p className="mt-5 text-xl text-primary md:text-2xl">Data scientist et développeur IA en santé</p>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
            Je conçois des modèles de machine learning et des pipelines de données appliqués à la santé.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href="#projects">Voir mes projets <ArrowDown aria-hidden="true" /></a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="mailto:matthieu.graziani007@gmail.com">Me contacter <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
          <div className="mt-7 flex gap-6 text-sm">
            <a href="https://github.com/matthieugraziani" target="_blank" rel="noopener noreferrer" aria-label="Profil GitHub de Matthieu Graziani (nouvel onglet)" className="social-link">
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/matthieu-graziani-4190b526b" target="_blank" rel="noopener noreferrer" aria-label="Profil LinkedIn de Matthieu Graziani (nouvel onglet)" className="social-link">
              <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>
        <div className="flex flex-col items-start gap-7 md:items-center">
          <img src={avatar} alt="Portrait illustré de Matthieu Graziani" width="192" height="192" className="h-40 w-40 rounded-full border border-border object-contain md:h-48 md:w-48" />
          <figure className="w-full max-w-[280px]">
            <svg viewBox="0 0 280 100" fill="none" className="h-auto w-full" role="img" aria-labelledby="survival-title">
              <title id="survival-title">Courbe de survie illustrative, sans données chiffrées</title>
              <path d="M12 10V88H268" stroke="hsl(var(--border))" />
              <path d="M12 18H62V29H103V42H148V56H192V69H235V78H268" stroke="hsl(var(--primary))" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            <figcaption className="mt-2 text-xs text-muted-foreground">Illustration d'une courbe de survie</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
