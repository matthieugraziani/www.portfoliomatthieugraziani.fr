import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { Link } from "react-router-dom";

const Index = () => (
  <div className="min-h-screen">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-50 focus:bg-background focus:p-3 focus:text-primary">Aller au contenu</a>
    <header className="border-b border-border">
      <div className="page-width flex flex-wrap items-center justify-between gap-5 py-6">
        <a href="#main" className="text-base font-medium tracking-tight">Matthieu Graziani</a>
        <nav aria-label="Navigation principale" className="flex gap-6 text-sm sm:gap-8">
          <a href="#projects" className="hover:text-primary">Projets</a>
          <a href="#skills" className="hover:text-primary">Compétences</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </nav>
      </div>
    </header>
    <main id="main" tabIndex={-1}>
      <Hero />
      <Projects />
      <Skills />
      <Contact />
    </main>
    <footer className="border-t border-border py-7">
      <div className="page-width flex flex-col justify-between gap-5 text-xs leading-relaxed text-muted-foreground lg:flex-row lg:items-center">
        <p>© 2026 Matthieu Graziani. Tous droits réservés.</p>
        <nav aria-label="Informations légales" className="flex flex-wrap gap-x-5 gap-y-3">
          <Link to="/politique-de-confidentialite" className="underline underline-offset-4 hover:text-primary">Politique de confidentialité</Link>
          <Link to="/conditions-generales" className="underline underline-offset-4 hover:text-primary">Conditions générales</Link>
          <Link to="/politique-cookies" className="underline underline-offset-4 hover:text-primary">Politique de cookies</Link>
        </nav>
      </div>
    </footer>
  </div>
);

export default Index;
