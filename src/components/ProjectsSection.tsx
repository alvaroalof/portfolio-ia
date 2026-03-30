import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Clasificador de Imágenes",
    desc: "Red neuronal convolucional entrenada con TensorFlow para clasificar imágenes en 10 categorías con un 94% de precisión.",
    tags: ["Python", "TensorFlow", "CNN"],
  },
  {
    title: "Chatbot con NLP",
    desc: "Asistente virtual basado en procesamiento de lenguaje natural que responde preguntas frecuentes de forma inteligente.",
    tags: ["Python", "NLP", "Transformers"],
  },
  {
    title: "Dashboard de Análisis de Datos",
    desc: "Panel interactivo para visualizar y explorar datasets con filtros dinámicos y gráficos en tiempo real.",
    tags: ["React", "TypeScript", "Recharts"],
  },
  {
    title: "Predicción de Precios",
    desc: "Modelo de regresión para predecir precios de vivienda usando técnicas de feature engineering y XGBoost.",
    tags: ["Python", "Scikit-Learn", "Pandas"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="proyectos" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-2 font-mono text-sm tracking-widest text-primary uppercase">
            Proyectos
          </h2>
          <h3 className="mb-12 text-3xl font-bold text-foreground md:text-4xl">
            Trabajo destacado
          </h3>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-[0_0_40px_hsl(var(--glow)/0.08)]"
            >
              <h4 className="mb-2 text-xl font-semibold text-foreground">{p.title}</h4>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              <div className="mb-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <Github size={16} /> Código
                </a>
                <a
                  href="#"
                  className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <ExternalLink size={16} /> Demo
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
