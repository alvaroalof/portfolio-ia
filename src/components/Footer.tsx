import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border px-6 py-10">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm font-semibold text-primary">&lt;/&gt;</span>
        <span className="text-sm text-muted-foreground">
          Diseñado y desarrollado con <span className="text-primary">♥</span> y mucho café
        </span>
      </div>
      <div className="flex items-center gap-4">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
          <Github size={18} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
          <Linkedin size={18} />
        </a>
        <a href="mailto:tuemail@ejemplo.com" className="text-muted-foreground transition-colors hover:text-primary">
          <Mail size={18} />
        </a>
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        © {new Date().getFullYear()} — v1.0.0
      </p>
    </div>
  </footer>
);

export default Footer;
