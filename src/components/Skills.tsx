import { Card } from "@/components/ui/card";
import { Brain, Code, Database, LineChart, Network, Cpu } from "lucide-react";

const skills = [
  {
    icon: Brain,
    title: "Machine Learning & IA",
    items: ["Scikit-learn", "PyTorch", "SegResNet", "Model Evaluation"],
  },
  {
    icon: Network,
    title: "Deep Learning & Vision",
    items: ["MONAI", "CNN", "3D Medical Imaging", "OpenCV"],
  },
  {
    icon: Code,
    title: "Développement",
    items: ["Python", "CLI Tools", "TypeScript", "Streamlit"],
  },
  {
    icon: Database,
    title: "Data Engineering",
    items: ["Pandas", "NumPy", "ETL", "SQLite", "SQL"],
  },
  {
    icon: LineChart,
    title: "Analyse & Visualisation",
    items: ["Data Analysis", "Plotly", "Dashboards", "Benchmarking"],
  },
  {
    icon: Cpu,
    title: "Software Engineering",
    items: ["Git", "Docker", "GitHub Actions", "Ruff", "Pytest", "CI/CD"],
  },
];

const Skills = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Compétences <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">techniques</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Technologies et méthodes mobilisées dans mes projets personnels et prototypes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <Card
              key={skill.title}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <skill.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-3">{skill.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="text-sm px-3 py-1 bg-muted rounded-full text-muted-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
