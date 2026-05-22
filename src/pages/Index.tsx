import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Skills />
      <Projects />
      <Contact />
      
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center text-muted-foreground">
          <p className="mb-3">© 2002 Portfolio Data Scientist & Développeur IA. Tous droits réservés.</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/politique-de-confidentialite" className="hover:text-foreground transition-colors underline underline-offset-2">
              Politique de confidentialité
            </Link>
            <Link to="/conditions-generales" className="hover:text-foreground transition-colors underline underline-offset-2">
              Conditions générales
            </Link>
            <Link to="/politique-cookies" className="hover:text-foreground transition-colors underline underline-offset-2">
              Politique de cookies
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
