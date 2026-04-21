import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Lenguajes",
    skills: [
      { name: "TypeScript", level: 88, icon: "📘" },
      { name: "Python", level: 82, icon: "🐍" },
      { name: "JavaScript", level: 85, icon: "🟨" },
      { name: "HTML / CSS", level: 80, icon: "🎨" },
    ],
  },
  {
    title: "IA & Agentes",
    skills: [
      { name: "Gemini AI", level: 80, icon: "✨" },
      { name: "OpenAI / LLMs", level: 75, icon: "🤖" },
      { name: "Prompt Engineering", level: 80, icon: "🧠" },
      { name: "Agentes & RAG", level: 70, icon: "🕸️" },
    ],
  },
  {
    title: "Stack & Tools",
    skills: [
      { name: "React + Vite", level: 85, icon: "⚛️" },
      { name: "Tailwind CSS", level: 88, icon: "💨" },
      { name: "Firebase", level: 75, icon: "🔥" },
      { name: "Make.com / iPaaS", level: 78, icon: "⚡" },
    ],
  },
];

const certifications = [
  "Estudios en Inteligencia Artificial — en curso",
  "Desarrollo Full-Stack con React + TypeScript",
  "Integración de LLMs con Gemini AI",
  "Automatización de procesos con Make.com",
];

const SkillsSection = () => {
  return (
    <section id="habilidades" className="relative px-6 py-28">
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 rounded-xl border border-border bg-card p-6"
        >
          <h4 className="mb-4 font-mono text-xs font-semibold tracking-widest text-primary uppercase">
            Formación & Aprendizaje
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
