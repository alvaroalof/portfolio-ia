import { motion } from "framer-motion";
import { Brain, Code, Lightbulb, Zap } from "lucide-react";

const highlights = [
  { icon: Zap, title: "Agentes IA", desc: "Agentes autónomos con LLMs (Gemini, GPT) que clasifican, deciden y derivan tareas en producción.", accent: "from-[hsl(140,60%,50%)] to-primary" },
  { icon: Code, title: "Automatización", desc: "Bots y workflows en TypeScript que conectan SaaS (Make, Firebase) y eliminan trabajo repetitivo.", accent: "from-[hsl(280,70%,60%)] to-primary" },
  { icon: Brain, title: "Integración LLMs", desc: "Middleware en Python para orquestar múltiples modelos con caché, fallback y observabilidad.", accent: "from-primary to-[hsl(200,80%,60%)]" },
  { icon: Lightbulb, title: "Producto end-to-end", desc: "Del prototipo al deploy en Vercel/Firebase. Frontend en React + TypeScript con foco en UX.", accent: "from-[hsl(45,80%,55%)] to-[hsl(20,80%,55%)]" },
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
              Construyo IA
              <br />
              <span className="text-primary">que envía</span>
            </h3>
            <p className="mb-6 text-muted-foreground leading-relaxed">
              Soy <span className="text-foreground font-medium">Álvaro Alonso Fernández</span>,
              estudiante de Inteligencia Artificial centrado en construir agentes y
              automatizaciones que resuelvan problemas reales — no demos bonitas.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Trabajo principalmente con <span className="text-primary">TypeScript</span> y{" "}
              <span className="text-primary">Python</span>, integrando LLMs con
              herramientas como Gemini, Firebase y Make para entregar productos
              end-to-end.
            </p>

            {/* Mini timeline */}
            <div className="mt-8 space-y-4 border-l-2 border-primary/20 pl-6">
              {[
                { year: "2026", text: "Agentes IA en producción (Zalando Triage, Middleware-IA)" },
                { year: "2025", text: "Automatizaciones para e-commerce y logística" },
                { year: "2024", text: "Inmersión en LLMs y desarrollo full-stack con TS" },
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
