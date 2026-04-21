import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

const EMAIL = "alvaroaf221@gmail.com";
const GITHUB_URL = "https://github.com/alvaroalof";
const LINKEDIN_URL = "https://www.linkedin.com/in/álvaro-alonso-fernández-4a304a283/";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(`Contacto de ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;
    window.open(mailto);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contacto" className="relative px-6 py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/[0.03] to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-2 font-mono text-sm tracking-widest text-primary uppercase">
            Contacto
          </h2>
          <h3 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            ¿Listo para colaborar?
          </h3>
          <p className="mx-auto max-w-md text-muted-foreground">
            Siempre abierto a nuevas oportunidades, proyectos interesantes
            y conversaciones sobre IA y automatización.
          </p>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-5">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 md:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Tu nombre"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <input
                type="email"
                placeholder="Tu email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <textarea
              placeholder="Cuéntame sobre tu proyecto o idea..."
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full resize-none rounded-lg border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:shadow-[0_0_30px_hsl(var(--glow)/0.4)]"
            >
              {sent ? "✓ Mensaje enviado" : <><Send size={18} /> Enviar mensaje</>}
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 md:col-span-2"
          >
            <div className="rounded-xl border border-border bg-card p-6">
              <h4 className="mb-4 font-mono text-xs font-semibold tracking-widest text-primary uppercase">
                Conecta conmigo
              </h4>
              <div className="space-y-4">
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <Mail size={16} className="text-primary" />
                  </div>
                  {EMAIL}
                </a>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <Github size={16} className="text-primary" />
                  </div>
                  github.com/alvaroalof
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <Linkedin size={16} className="text-primary" />
                  </div>
                  Álvaro Alonso Fernández
                </a>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin size={16} className="text-primary" />
                  </div>
                  España 🇪🇸
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-dashed border-primary/30 bg-primary/5 p-5 text-center">
              <p className="font-mono text-xs text-primary">
                💡 Respondo en menos de 24h
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
