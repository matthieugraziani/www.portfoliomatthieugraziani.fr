import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

const projects = [
  {
    title: "DiagMind.AI",
    category: "Computer Vision · Medical AI",
    description: "Prototype de recherche en segmentation 3D de tumeurs cérébrales à partir d'IRM multimodales BraTS 2021. Le projet comprend un pipeline PyTorch/MONAI, l'inférence du modèle SegResNet, des outils d'évaluation et une interface de visualisation Streamlit. Ce prototype n'est pas un dispositif médical certifié.",
    image: project2,
    tags: ["Python", "PyTorch", "MONAI", "3D MRI", "Streamlit"],
    github: "https://github.com/matthieugraziani/DiagMind.AI",
    demo: "https://diagmind.fr/",
  },
  {
    title: "BDPM Database",
    category: "Data Engineering · Analytics",
    description: "Pipeline de collecte et de transformation de la Base de Données Publique des Médicaments en base SQLite exploitable, avec traitements ETL, API et tableau de bord Streamlit pour explorer les données pharmaceutiques.",
    image: project3,
    tags: ["Python", "ETL", "SQLite", "API", "Streamlit"],
    github: "https://github.com/matthieugraziani/bdpm-database",
    demo: "https://bdpm-database-wtcybha9ypy6kvege9vxes.streamlit.app/",
  },
  {
    title: "py-import-checker",
    category: "Python · Developer Tooling",
    description: "Outil en ligne de commande qui analyse un projet Python pour détecter les imports non résolus. Conçu pour s'intégrer aux workflows de développement et d'intégration continue.",
    image: project1,
    tags: ["Python", "CLI", "Packaging", "GitHub Actions"],
    github: "https://github.com/matthieugraziani/py-import-checker",
    demo: "https://pypi.org/project/py-import-checker/",
    demoLabel: "PyPI",
  },
  {
    title: "GitHub Actions Templates",
    category: "DevEx · CI/CD · Quality",
    description: "Collection de workflows réutilisables pour structurer l'intégration continue, les tests, le linting, le typage, la sécurité, la documentation et les releases de projets Python.",
    image: project4,
    tags: ["GitHub Actions", "CI/CD", "Ruff", "Pytest", "Security"],
    github: "https://github.com/matthieugraziani/github-actions-templates",
  },
  {
    title: "Speaker Recognition Local",
    category: "Audio · Machine Learning",
    description: "Prototype local de reconnaissance de locuteurs, avec extraction de caractéristiques audio et expérimentation de méthodes de classification.",
    image: project1,
    tags: ["Python", "Audio", "Feature Engineering", "ML"],
    github: "https://github.com/matthieugraziani/speaker-recognition-local",
  },
  {
    title: "GPU Performance Lab",
    category: "Performance · Benchmarking",
    description: "Environnement d'expérimentation pour comparer les performances CPU/GPU et visualiser les résultats de benchmarks.",
    image: project3,
    tags: ["Python", "GPU", "Benchmarking", "Streamlit"],
    github: "https://github.com/matthieugraziani/gpu-performance-lab",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Projets <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">phares</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Des projets appliqués en IA, Python, Computer Vision et ingénierie des données
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`Illustration du projet ${project.title}`}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60" />
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm text-primary mb-2">{project.category}</p>
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code source
                    </a>
                  </Button>
                  {project.demo && (
                    <Button variant="hero" size="sm" className="flex-1" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        {project.demoLabel ?? "Voir le projet"}
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
