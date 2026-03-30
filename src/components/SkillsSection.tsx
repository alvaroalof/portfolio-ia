import { motion } from "framer-motion";

const skills = [
  { name: "Python", level: 85 },
  { name: "TensorFlow / PyTorch", level: 65 },
  { name: "Machine Learning", level: 70 },
  { name: "React / TypeScript", level: 60 },
  { name: "SQL & Bases de Datos", level: 55 },
  { name: "Git & Control de Versiones", level: 70 },
];

const tools = ["Jupyter Notebook", "Google Colab", "VS Code", "Docker", "Pandas", "NumPy", "Scikit-Learn", "Hugging Face"];

const SkillsSection = () => {
  return (
    <section id="habilidades" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-2 font-mono text-sm tracking-widest text-primary uppercase">
            Habilidades
          </h2>
          <h3 className="mb-12 text-3xl font-bold text-foreground md:text-4xl">
            Tecnologías y herramientas
          </h3>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Bars */}
          <div className="space-y-6">
            {skills.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-foreground font-medium">{s.name}</span>
                  <span className="text-muted-foreground">{s.level}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full rounded-full bg-primary"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tool tags */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap gap-3 content-start"
          >
            {tools.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
