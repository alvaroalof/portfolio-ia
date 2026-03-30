import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Lenguajes",
    skills: [
      { name: "Python", level: 90, icon: "🐍" },
      { name: "TypeScript", level: 65, icon: "📘" },
      { name: "SQL", level: 60, icon: "🗄️" },
      { name: "R", level: 40, icon: "📊" },
    ],
  },
  {
    title: "IA & ML",
    skills: [
      { name: "TensorFlow", level: 75, icon: "🔶" },
      { name: "PyTorch", level: 70, icon: "🔥" },
      { name: "Scikit-Learn", level: 80, icon: "⚙️" },
      { name: "Hugging Face", level: 65, icon: "🤗" },
    ],
  },
  {
    title: "Herramientas",
    skills: [
      { name: "Docker", level: 55, icon: "🐳" },
      { name: "Git", level: 75, icon: "🌿" },
      { name: "Linux", level: 60, icon: "🐧" },
      { name: "Jupyter", level: 85, icon: "📓" },
    ],
  },
];

const certifications = [
  "Deep Learning Specialization — Coursera",
  "TensorFlow Developer Certificate",
  "AWS Machine Learning — Specialty",
  "Python for Data Science — IBM",
];

const SkillsSection = () => {
  return (
    <section id="habilidades" className="relative px-6 py-28">
      {/* Subtle bg accent */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="relative mx-auto max-w-6xl">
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
            Mi stack tecnológico
          </h3>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.15 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <h4 className="mb-5 font-mono text-xs font-semibold tracking-widest text-primary uppercase">
                {cat.title}
              </h4>
              <div className="space-y-4">
                {cat.skills.map((s, i) => (
                  <div key={s.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 font-medium text-foreground">
                        <span>{s.icon}</span> {s.name}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{s.level}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: catIdx * 0.15 + i * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-[hsl(200,80%,60%)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 rounded-xl border border-border bg-card p-6"
        >
          <h4 className="mb-4 font-mono text-xs font-semibold tracking-widest text-primary uppercase">
            Certificaciones & Cursos
          </h4>
          <div className="grid gap-3 sm:grid-cols-2">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3 text-sm text-muted-foreground"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs text-primary">✓</span>
                {cert}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
