import { motion } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";

const projects = [
  {
    title: "NeuroVision",
    desc: "Red neuronal convolucional entrenada con TensorFlow que clasifica imágenes médicas en 10 categorías con un 94.7% de precisión. Incluye data augmentation y transfer learning desde ResNet50.",
    tags: ["Python", "TensorFlow", "CNN", "OpenCV"],
    featured: true,
    emoji: "🧠",
  },
  {
    title: "ChatIQ",
    desc: "Asistente virtual basado en fine-tuning de GPT con RAG (Retrieval-Augmented Generation) para responder preguntas sobre documentación técnica de forma precisa.",
    tags: ["Python", "LangChain", "Transformers", "FAISS"],
    featured: true,
    emoji: "💬",
  },
  {
    title: "DataPulse",
    desc: "Dashboard interactivo para visualizar datasets de hasta 1M de registros con filtros dinámicos, detección de anomalías en tiempo real y exportación automatizada.",
    tags: ["React", "TypeScript", "D3.js", "WebSockets"],
    featured: false,
    emoji: "📊",
  },
  {
    title: "PriceOracle",
    desc: "Modelo ensemble (XGBoost + LightGBM + Neural Net) para predecir precios inmobiliarios con feature engineering avanzado. RMSE 15% menor que modelos baseline.",
    tags: ["Python", "Scikit-Learn", "XGBoost", "Pandas"],
    featured: false,
    emoji: "🏠",
  },
  {
    title: "SentimentStream",
    desc: "Pipeline de NLP en tiempo real que analiza sentimiento en redes sociales usando BERT fine-tuned. Procesa +10K tweets/minuto con visualización en vivo.",
    tags: ["Python", "BERT", "Kafka", "Streamlit"],
    featured: false,
    emoji: "🔍",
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
          className="mb-12 flex items-end justify-between"
        >
          <div>
            <h2 className="mb-2 font-mono text-sm tracking-widest text-primary uppercase">
              Proyectos
            </h2>
            <h3 className="text-3xl font-bold text-foreground md:text-4xl">
              Lo que he construido
            </h3>
          </div>
          <p className="hidden text-sm text-muted-foreground md:block">
            {projects.length} proyectos · código abierto
          </p>
        </motion.div>

        {/* Featured projects - larger */}
        <div className="mb-6 grid gap-6 md:grid-cols-2">
          {projects.filter(p => p.featured).map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-8 transition-all hover:border-primary/40 hover:shadow-[0_0_60px_hsl(var(--glow)/0.08)]"
            >
              <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary">
                <Star size={12} /> Destacado
              </div>
              <span className="text-4xl">{p.emoji}</span>
              <h4 className="mt-4 mb-2 text-xl font-bold text-foreground">{p.title}</h4>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              <div className="mb-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-md bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a href="#" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <Github size={16} /> Código
                </a>
                <a href="#" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <ExternalLink size={16} /> Demo
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Other projects - compact grid */}
        <div className="grid gap-4 md:grid-cols-3">
          {projects.filter(p => !p.featured).map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="text-2xl">{p.emoji}</span>
                <h4 className="font-semibold text-foreground">{p.title}</h4>
              </div>
              <p className="mb-4 text-xs leading-relaxed text-muted-foreground">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.slice(0, 3).map((t) => (
                  <span key={t} className="rounded bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
