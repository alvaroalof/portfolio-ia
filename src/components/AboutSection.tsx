import { motion } from "framer-motion";
import { Brain, Code, Lightbulb } from "lucide-react";

const highlights = [
  { icon: Brain, title: "IA & ML", desc: "Explorando redes neuronales, NLP y visión por computador." },
  { icon: Code, title: "Desarrollo", desc: "Construyendo aplicaciones web y scripts de datos." },
  { icon: Lightbulb, title: "Innovación", desc: "Buscando soluciones creativas con tecnología de vanguardia." },
];

const AboutSection = () => {
  return (
    <section id="sobre-mi" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-2 font-mono text-sm tracking-widest text-primary uppercase">
            Sobre Mí
          </h2>
          <h3 className="mb-8 text-3xl font-bold text-foreground md:text-4xl">
            Construyendo el futuro con IA
          </h3>
          <p className="mb-12 max-w-2xl text-muted-foreground leading-relaxed">
            Soy estudiante de inteligencia artificial con una gran curiosidad por entender
            cómo las máquinas pueden aprender y tomar decisiones. Me encanta experimentar
            con modelos de machine learning, analizar datos y crear prototipos funcionales
            que resuelvan problemas reales.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <h.icon size={24} />
              </div>
              <h4 className="mb-2 text-lg font-semibold text-foreground">{h.title}</h4>
              <p className="text-sm text-muted-foreground">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
