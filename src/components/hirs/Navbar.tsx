import { whatsappLink } from "@/lib/contact";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#hallazgos", label: "Hallazgos" },
  { href: "#simulador", label: "Simulador" },
  { href: "#impacto", label: "Impacto" },
  { href: "#plan", label: "Plan" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold-line bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex min-w-0 items-baseline gap-3">
          <span className="font-brand text-2xl font-semibold tracking-[0.2em] text-primary">HIRS</span>
          <span className="hidden truncate text-xs text-muted-foreground sm:inline">
            Clothing <span className="mx-1 text-primary/60">|</span> Diagnóstico Estratégico de Crecimiento
          </span>
        </a>
        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="eyebrow text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild variant="gold" size="sm">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Agendar</a>
          </Button>
        </div>
      </nav>
    </header>
  );
}
