import { motion } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";

const projects = [
  {
    title: "Zalando Triage",
    desc: "Agente de triaje inteligente que automatiza la clasificación de incidencias de e-commerce. Usa Gemini AI para entender el contexto del ticket y Firebase para persistir y derivar al equipo correcto.",
    tags: ["TypeScript", "Gemini AI", "Firebase", "Agents"],
    repo: "https://github.com/alvaroalof/Zalando-Triage",
    demo: null,
    featured: true,
    emoji: "🛍️",
  },
  {
    title: "Portfolio v2",
    desc: "Mi portfolio personal con integración dinámica a la API de GitHub: estrellas, forks y lenguajes en tiempo real. Diseño minimalista, animaciones con motion/react y CV integrado.",
    tags: ["React", "TypeScript", "Tailwind", "GitHub API"],
    repo: "https://github.com/alvaroalof/Portfolio",
    demo: "https://portfolio-mocha-nine-k1hz92zvba.vercel.app",
    featured: true,
    emoji: "💼",
  },
  {
    title: "Ikea Automation",
    desc: "Automatización end-to-end de procesos internos tipo Ikea: scraping, parsing de catálogos y generación de tareas accionables.",
    tags: ["TypeScript", "Automation", "Node"],
    repo: "https://github.com/alvaroalof/Ikea-Automation",
    featured: false,
    emoji: "📦",
  },
  {
    title: "Seur Automation",
    desc: "Bot que automatiza el seguimiento y gestión de envíos de Seur: reduce tareas repetitivas del equipo de logística.",
    tags: ["TypeScript", "RPA", "Logistics"],
    repo: "https://github.com/alvaroalof/Seur-Atomation",
    featured: false,
    emoji: "🚚",
  },
  {
    title: "Make Automation",
    desc: "Conjunto de escenarios y conectores TypeScript para Make.com — automatizando flujos entre apps SaaS sin fricción.",
    tags: ["TypeScript", "Make.com", "iPaaS"],
    repo: "https://github.com/alvaroalof/Make-Automation",
    featured: false,
    emoji: "⚡",
  },
  {
    title: "Middleware IA",
    desc: "Capa middleware en Python para orquestar llamadas a múltiples modelos de IA con caché, fallback y logging estructurado.",
    tags: ["Python", "LLMs", "Middleware"],
    repo: "https://github.com/alvaroalof/Middleware-IA",
    featured: false,
    emoji: "🧩",
  },
  {
    title: "DataSync Gestoría",
    desc: "Herramienta de sincronización de datos para gestorías: unifica información dispersa en hojas de cálculo y la presenta de forma usable.",
    tags: ["HTML", "JavaScript", "Data"],
    repo: "https://github.com/alvaroalof/DataSync-Gestor-a",
    featured: false,
    emoji: "📊",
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
          <a
            href="https://github.com/alvaroalof"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary md:flex"
          >
            <Github size={14} /> Ver todo en GitHub →
          </a>
        </motion.div>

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
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <Github size={16} /> Código
                </a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
                    <ExternalLink size={16} /> Demo
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {projects.filter(p => !p.featured).map((p, i) => (
            <motion.a
              key={p.title}
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="group block rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{p.emoji}</span>
                  <h4 className="font-semibold text-foreground">{p.title}</h4>
                </div>
                <Github size={14} className="text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
              <p className="mb-4 text-xs leading-relaxed text-muted-foreground">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.slice(0, 3).map((t) => (
                  <span key={t} className="rounded bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
