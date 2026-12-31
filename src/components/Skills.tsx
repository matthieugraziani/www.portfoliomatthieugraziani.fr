const skills = [
  {
    title: "Apprentissage automatique",
    items: ["Scikit-learn", "TensorFlow", "PyTorch", "XGBoost", "SegResNet", "Évaluation des modèles"],
  },
  {
    title: "Apprentissage profond",
    items: ["Réseaux de neurones", "CNN", "RNN/LSTM", "Transformeurs", "MONAI", "Imagerie médicale 3D"],
  },
  {
    title: "Programmation",
    items: ["Python", "R", "SQL", "JavaScript/TypeScript", "Outils en ligne de commande", "Streamlit"],
  },
  {
    title: "Ingénierie des données",
    items: ["Pandas", "NumPy", "Apache Spark", "Pipelines ETL", "SQLite"],
  },
  {
    title: "Visualisation",
    items: ["Matplotlib", "Plotly", "Seaborn", "Power BI", "Analyse des données", "Tableaux de bord", "Comparaison de performances"],
  },
  {
    title: "Traitement du langage & vision",
    items: ["NLTK", "spaCy", "OpenCV", "Hugging Face"],
  },
  {
    title: "Ingénierie logicielle",
    items: ["Git", "Docker", "GitHub Actions", "Ruff", "Pytest", "CI/CD"],
  },
];

const Skills = () => {
  return (
    <section id="skills" aria-labelledby="skills-title" className="page-width section-space border-b border-border">
      <p className="section-label mb-3">Outils & disciplines</p>
      <h2 id="skills-title" className="section-title">Compétences</h2>
      <p className="mt-4 max-w-[65ch] text-muted-foreground">Technologies et méthodes mobilisées dans mes projets personnels et prototypes.</p>
      <dl className="mt-8 grid gap-x-12 sm:grid-cols-2">
        {skills.map((skill) => (
          <div key={skill.title} className="border-t border-border py-5">
            <dt className="font-medium">{skill.title}</dt>
            <dd className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">{skill.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Skills;
