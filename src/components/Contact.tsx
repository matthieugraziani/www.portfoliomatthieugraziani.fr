import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" aria-labelledby="contact-title" className="page-width section-space">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="section-label mb-3">Échangeons</p>
          <h2 id="contact-title" className="section-title">Contact</h2>
          <p className="mt-4 max-w-[45ch] leading-relaxed text-muted-foreground">Une question, une collaboration ou une opportunité ? Contactons-nous.</p>
        </div>
        <div className="md:pt-7">
          <a href="mailto:matthieu.graziani007@gmail.com" className="text-link break-words text-base sm:text-lg">matthieu.graziani007@gmail.com</a>
          <div className="mt-4">
            <a href="https://www.linkedin.com/in/matthieu-graziani-4190b526b" target="_blank" rel="noopener noreferrer" aria-label="Contacter Matthieu Graziani sur LinkedIn (nouvel onglet)" className="social-link text-sm">LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>
          <Button size="lg" className="mt-7" asChild>
            <a href="mailto:matthieu.graziani007@gmail.com">Envoyer un email <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
