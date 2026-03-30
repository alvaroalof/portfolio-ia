import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20"
    >
      {/* Glow orb */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center"
      >
        <p className="mb-4 font-mono text-sm tracking-widest text-primary uppercase">
          Estudiante de Inteligencia Artificial
        </p>
        <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl">
          Hola, soy{" "}
          <span className="text-primary">Tu Nombre</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-muted-foreground">
          Apasionado por la inteligencia artificial, el machine learning y la
          creación de soluciones tecnológicas que transformen el mundo.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href="#proyectos"
            className="rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:shadow-[0_0_30px_hsl(var(--glow)/0.4)]"
          >
            Ver Proyectos
          </a>
          <a
            href="#contacto"
            className="rounded-lg border border-border bg-secondary px-6 py-3 font-medium text-secondary-foreground transition-colors hover:bg-surface-hover"
          >
            Contacto
          </a>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10"
      >
        <ArrowDown className="text-muted-foreground" size={24} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
