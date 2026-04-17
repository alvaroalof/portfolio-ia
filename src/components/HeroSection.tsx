import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Terminal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type CodeLine = {
  prompt: string;
  content: string;
  tone: "command" | "output" | "success";
};

const codeLines: CodeLine[] = [
  { prompt: ">>> ", content: "import neural_network as nn", tone: "command" },
  { prompt: ">>> ", content: "model = nn.Transformer(layers=12)", tone: "command" },
  { prompt: ">>> ", content: "model.train(dataset='universe')", tone: "command" },
  { prompt: ">>> ", content: "accuracy = model.evaluate()", tone: "command" },
  { prompt: ">>> ", content: "print(f'Accuracy: {accuracy:.2f}%')", tone: "command" },
  { prompt: "", content: "Accuracy: 97.42%", tone: "output" },
  { prompt: ">>> ", content: "model.deploy(target='production')", tone: "command" },
  { prompt: "", content: "✓ Modelo desplegado exitosamente 🚀", tone: "success" },
];

// Animation tuning — adjust here to change the feel of the terminal.
const TYPING_SPEED_MS = { min: 28, max: 70 };
const PUNCTUATION_PAUSE_MS = 180;
const LINE_PAUSE_MS = 450;
const INITIAL_DELAY_MS = 700;
const PUNCTUATION = /[.,;:!?)\]}'"]/;

const toneClass: Record<CodeLine["tone"], string> = {
  command: "text-muted-foreground",
  output: "text-foreground",
  success: "text-primary",
};

const TerminalCursor = ({ blinking }: { blinking: boolean }) => {
  if (!blinking) {
    return (
      <span
        aria-hidden
        className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-primary align-middle"
      />
    );
  }
  return (
    <motion.span
      aria-hidden
      className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-primary align-middle"
      // Stepped opacity gives a sharp on/off blink like a real terminal,
      // instead of the default smooth fade.
      animate={{ opacity: [1, 1, 0, 0] }}
      transition={{
        duration: 1,
        times: [0, 0.5, 0.5, 1],
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
};

const HeroSection = () => {
  const prefersReducedMotion = useReducedMotion();

  const fullLines = useMemo(
    () => codeLines.map((line) => line.prompt + line.content),
    [],
  );

  const [displayedLines, setDisplayedLines] = useState<string[]>(() =>
    prefersReducedMotion ? fullLines : [],
  );
  const [currentLine, setCurrentLine] = useState(
    prefersReducedMotion ? codeLines.length : 0,
  );
  const [currentChar, setCurrentChar] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  // Small delay before the first character so the terminal card finishes
  // sliding in before anything starts typing.
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timeout = setTimeout(() => setHasStarted(true), INITIAL_DELAY_MS);
    return () => clearTimeout(timeout);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !hasStarted) return;
    if (currentLine >= codeLines.length) return;

    const { prompt } = codeLines[currentLine];
    const line = fullLines[currentLine];
    const isPromptPhase = currentChar < prompt.length;

    if (currentChar < line.length) {
      // Prompts (">>> ") appear instantly — a REPL user doesn't "type" the
      // prompt itself, only the command that follows.
      const nextChar = isPromptPhase ? prompt.length : currentChar + 1;
      const prevChar = line[currentChar - 1] ?? "";
      const delay = isPromptPhase
        ? 0
        : TYPING_SPEED_MS.min +
          Math.random() * (TYPING_SPEED_MS.max - TYPING_SPEED_MS.min) +
          (PUNCTUATION.test(prevChar) ? PUNCTUATION_PAUSE_MS : 0);

      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => {
          const updated = [...prev];
          updated[currentLine] = line.slice(0, nextChar);
          return updated;
        });
        setCurrentChar(nextChar);
      }, delay);
      return () => clearTimeout(timeout);
    }

    // Line finished — pause briefly before starting the next one.
    const timeout = setTimeout(() => {
      setCurrentLine((l) => l + 1);
      setCurrentChar(0);
    }, LINE_PAUSE_MS);
    return () => clearTimeout(timeout);
  }, [currentLine, currentChar, hasStarted, prefersReducedMotion, fullLines]);

  const isFinished = currentLine >= codeLines.length;
  // Blink the cursor while idle (before typing starts, between lines, and
  // after everything is done). Keep it solid while actively typing so it
  // feels responsive, like a real terminal.
  const activeLineLength = fullLines[currentLine]?.length ?? 0;
  const isIdle =
    !hasStarted || isFinished || currentChar >= activeLineLength;

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20"
    >
      {/* Animated grid background */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(hsl(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      {/* Multiple glow orbs */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-[400px] w-[400px] rounded-full bg-primary/8 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-[300px] w-[300px] rounded-full bg-accent/5 blur-[120px]" />

      <div className="relative z-10 grid w-full max-w-6xl gap-12 md:grid-cols-2 md:items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="font-mono text-xs text-primary">Disponible para proyectos</span>
          </motion.div>

          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Transformo{" "}
            <span className="relative">
              <span className="text-primary">datos</span>
              <motion.span
                className="absolute -bottom-1 left-0 h-0.5 bg-primary"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 0.8 }}
              />
            </span>
            <br />
            en{" "}
            <span className="bg-gradient-to-r from-primary to-[hsl(200,80%,60%)] bg-clip-text text-transparent">
              inteligencia
            </span>
          </h1>
          <p className="mb-8 max-w-md text-lg leading-relaxed text-muted-foreground">
            Estudiante de IA construyendo el futuro, un modelo a la vez.
            Especializado en deep learning, NLP y visión por computador.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#proyectos"
              className="group flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:shadow-[0_0_30px_hsl(var(--glow)/0.4)]"
            >
              Ver Proyectos
              <motion.span
                className="inline-block"
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </a>
            <a
              href="#contacto"
              className="rounded-lg border border-border bg-secondary px-6 py-3 font-medium text-secondary-foreground transition-colors hover:border-primary/40"
            >
              Contacto
            </a>
          </div>

          {/* Quick stats */}
          <div className="mt-10 flex gap-8 border-t border-border pt-6">
            {[
              { value: "15+", label: "Proyectos" },
              { value: "3+", label: "Años aprendiendo" },
              { value: "5", label: "Tecnologías IA" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.15 }}
              >
                <p className="font-mono text-2xl font-bold text-primary">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: Terminal */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden md:block"
        >
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-primary/5">
            {/* Terminal header */}
            <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-destructive/60" />
              <div className="h-3 w-3 rounded-full bg-[hsl(45,80%,50%)]/60" />
              <div className="h-3 w-3 rounded-full bg-[hsl(140,60%,50%)]/60" />
              <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Terminal size={12} /> neural_lab.py
              </span>
            </div>
            {/* Terminal body */}
            <div
              className="p-5 font-mono text-sm leading-relaxed"
              aria-live="polite"
              aria-label="Demostración de una sesión de Python"
            >
              {/* If nothing has been typed yet, reserve the first line with a
                  blinking cursor so the terminal doesn't collapse to 0 height. */}
              {displayedLines.length === 0 && !isFinished && (
                <div className="text-muted-foreground">
                  {">>> "}
                  <TerminalCursor blinking />
                </div>
              )}
              {displayedLines.map((line, i) => (
                <div key={i} className={toneClass[codeLines[i].tone]}>
                  {line || "\u00A0"}
                  {i === currentLine && !isFinished && (
                    <TerminalCursor blinking={isIdle} />
                  )}
                </div>
              ))}
              {isFinished && (
                <div className="text-muted-foreground">
                  {">>> "}
                  <TerminalCursor blinking />
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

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
