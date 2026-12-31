import { ArrowUpRight } from "lucide-react";
import survivalAnalyticsImage from "@/assets/survival-analytics.webp.asset.json";
import diagmindImage from "@/assets/diagmind-ai.webp.asset.json";
import pipelineBdpmImage from "@/assets/pipeline-bdpm.webp.asset.json";
import veilleImage from "@/assets/veille-technologique.webp.asset.json";
import pyImportCheckerImage from "@/assets/py-import-checker.webp.asset.json";
import githubActionsImage from "@/assets/github-actions-templates.webp.asset.json";
import speakerRecognitionImage from "@/assets/speaker-recognition.webp.asset.json";
import gpuPerformanceImage from "@/assets/gpu-performance-lab.webp.asset.json";

const projects = [
  {
    title: "Survival Analytics",
    image: survivalAnalyticsImage.url,
    problem: "Analyser la survie de patients atteints de cancer du cerveau et identifier les facteurs de risque.",
    method: "Utiliser des algorithmes de régression et de classification pour estimer les probabilités de survie à partir des données des patients.",
    tags: ["Python", "Scikit-learn", "Pandas", "Survival Analysis", "XGBoost"],
    github: "https://github.com/matthieugraziani/ML-Survival-Analysis",
  },
  {
    title: "DiagMind.AI",
    image: diagmindImage.url,
    problem: "Aider au diagnostic des tumeurs cérébrales à partir d’images IRM.",
    method: "Détecter et classer les tumeurs avec un réseau de neurones convolutionnels (CNN), puis visualiser les zones d’intérêt sur les images médicales. Le prototype de recherche comprend également la segmentation 3D d’IRM multimodales BraTS 2021, un pipeline PyTorch/MONAI, l’inférence SegResNet, des outils d’évaluation et une interface Streamlit. Ce prototype n’est pas un dispositif médical certifié.",
    tags: ["PyTorch", "CNN", "Medical Imaging", "OpenCV", "TensorFlow", "Python", "MONAI", "3D MRI", "Streamlit"],
    github: "https://github.com/matthieugraziani/DiagMind.AI",
  },
  {
    title: "Pipeline BDPM",
    image: pipelineBdpmImage.url,
    problem: "Structurer les données de la Base de Données Publique des Médicaments (BDPM) pour faciliter leur analyse et leur exploitation.",
    method: "Automatiser l’extraction, la transformation et le chargement des données pharmaceutiques dans un pipeline de données, avec une base SQLite exploitable, une API et un tableau de bord Streamlit pour explorer les données pharmaceutiques.",
    tags: ["Python", "ETL", "SQL", "Data Pipeline", "Pandas", "SQLite", "API", "Streamlit"],
    github: "https://github.com/matthieugraziani/bdpm-database",
  },
  {
    title: "Veille Technologique",
    image: veilleImage.url,
    problem: "Suivre les avancées et les tendances en intelligence artificielle et en data science.",
    method: "Automatiser la veille par l’agrégation et l’analyse de sources multiples.",
    tags: ["Python", "Web Scraping", "NLP", "Automation"],
    github: "https://github.com/matthieugraziani/Veille",
  },
  {
    title: "py-import-checker",
    image: pyImportCheckerImage.url,
    problem: "Détecter les imports non résolus dans un projet Python.",
    method: "Analyser le projet avec un outil en ligne de commande conçu pour les workflows de développement et d’intégration continue.",
    tags: ["Python", "CLI", "Packaging", "GitHub Actions"],
    github: "https://github.com/matthieugraziani/py-import-checker",
  },
  {
    title: "GitHub Actions Templates",
    image: githubActionsImage.url,
    problem: "Structurer l’intégration continue et la qualité des projets Python.",
    method: "Réutiliser des workflows pour les tests, le linting, le typage, la sécurité, la documentation et les releases.",
    tags: ["GitHub Actions", "CI/CD", "Ruff", "Pytest", "Security"],
    github: "https://github.com/matthieugraziani/github-actions-templates",
  },
  {
    title: "Speaker Recognition Local",
    image: speakerRecognitionImage.url,
    problem: "Expérimenter la reconnaissance de locuteurs en local.",
    method: "Extraire des caractéristiques audio et expérimenter des méthodes de classification dans un prototype local.",
    tags: ["Python", "Audio", "Feature Engineering", "ML"],
    github: "https://github.com/matthieugraziani/speaker-recognition-local",
  },
  {
    title: "GPU Performance Lab",
    image: gpuPerformanceImage.url,
    problem: "Comparer les performances CPU/GPU dans un environnement d’expérimentation.",
    method: "Exécuter des benchmarks et en visualiser les résultats.",
    tags: ["Python", "GPU", "Benchmarking", "Streamlit"],
    github: "https://github.com/matthieugraziani/gpu-performance-lab",
  },
];

const Projects = () => (
  <section id="projects" aria-labelledby="projects-title" className="page-width section-space border-b border-border">
    <div className="mb-10">
      <p className="section-label mb-3">Du modèle au pipeline</p>
      <h2 id="projects-title" className="section-title">Projets</h2>
      <p className="mt-4 max-w-[65ch] text-muted-foreground">Machine learning, imagerie médicale et ingénierie des données.</p>
    </div>
    <ul>
      {projects.map((project) => (
        <li key={project.title} className="border-t border-border py-8 md:py-10">
          <article aria-label={project.title} className="grid gap-5 md:grid-cols-[240px_1fr] md:gap-12">
            <div>
              <h3 className="text-2xl md:text-[1.75rem]">{project.title}</h3>
              <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Code GitHub de ${project.title} (nouvel onglet)`} className="social-link mt-4 text-sm">
                Code sur GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <img
                src={project.image}
                alt={`Illustration du projet ${project.title}`}
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
                className="mt-6 aspect-[4/3] w-full border border-border object-cover"
              />
            </div>
            <div>
              <dl className="space-y-5">
                <div>
                  <dt className="mb-1 text-sm font-medium">Problème</dt>
                  <dd className="max-w-[65ch] leading-relaxed text-muted-foreground">{project.problem}</dd>
                </div>
                <div>
                  <dt className="mb-1 text-sm font-medium">Méthode</dt>
                  <dd className="max-w-[65ch] leading-relaxed text-muted-foreground">{project.method}</dd>
                </div>
              </dl>
              <ul aria-label={`Technologies de ${project.title}`} className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
                {project.tags.map((tag) => <li key={tag} className="border border-border px-2 py-1 text-xs text-muted-foreground">{tag}</li>)}
              </ul>
            </div>
          </article>
        </li>
      ))}
    </ul>
  </section>
);

export default Projects;
