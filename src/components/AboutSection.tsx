import { motion } from "framer-motion";
import { Brain, Code, Lightbulb, Zap } from "lucide-react";

const highlights = [
  { icon: Brain, title: "Deep Learning", desc: "Redes neuronales profundas, CNNs, RNNs y arquitecturas transformer para resolver problemas complejos.", accent: "from-primary to-[hsl(200,80%,60%)]" },
  { icon: Code, title: "MLOps & Dev", desc: "Pipelines de datos, APIs de modelos y despliegue en producción con Docker y cloud.", accent: "from-[hsl(280,70%,60%)] to-primary" },
  { icon: Lightbulb, title: "Investigación", desc: "Papers, experimentación con nuevas arquitecturas y contribución a proyectos open source.", accent: "from-[hsl(45,80%,55%)] to-[hsl(20,80%,55%)]" },
  { icon: Zap, title: "Automatización", desc: "Scripts inteligentes y bots que automatizan tareas repetitivas y mejoran la productividad.", accent: "from-[hsl(140,60%,50%)] to-primary" },
];

const AboutSection = () => {
  return (
    <section id="sobre-mi" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 md:grid-cols-5">
          {/* Left text - 2 cols */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-2 font-mono text-sm tracking-widest text-primary uppercase">
              Sobre Mí
            </h2>
            <h3 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
              Más que un
              <br />
              <span className="text-primary">estudiante</span>
            </h3>
            <p className="mb-6 text-muted-foreground leading-relaxed">
              Llevo más de 3 años sumergido en el mundo de la inteligencia artificial.
              Lo que empezó como curiosidad se convirtió en una pasión que me impulsa
              a construir, experimentar y romper cosas todos los días.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Creo firmemente que la IA no es solo tecnología — es una herramienta
              para resolver los problemas más importantes de nuestra generación.
            </p>

            {/* Mini timeline */}
            <div className="mt-8 space-y-4 border-l-2 border-primary/20 pl-6">
              {[
                { year: "2024", text: "Especialización en NLP y Transformers" },
                { year: "2023", text: "Primeros modelos de producción" },
                { year: "2022", text: "Inicio en Machine Learning" },
              ].map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className="relative"
                >
                  <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-primary bg-background" />
                  <span className="font-mono text-xs text-primary">{item.year}</span>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right cards - 3 cols */}
          <div className="grid gap-4 md:col-span-3 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40"
              >
                {/* Gradient top accent */}
                <div className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${h.accent} opacity-0 transition-opacity group-hover:opacity-100`} />
                
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <h.icon size={24} />
                </div>
                <h4 className="mb-2 text-lg font-semibold text-foreground">{h.title}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
