import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { to: "/", label: "Início" },
  { to: "/teoria", label: "Teoria" },
  { to: "/guia-fracoes", label: "Guia de Frações" },
  { to: "/fracoes-algebricas", label: "Frações Algébricas" },
  { to: "/razoes-proporcoes", label: "Razões e Proporções" },
  { to: "/percentagens", label: "Percentagens" },
  { to: "/exercicios", label: "Exercícios" },
  { to: "/quiz", label: "Quiz" },
  { to: "/flashcards", label: "Flashcards" },
  { to: "/visualizacoes", label: "Visualizações" },
  { to: "/videos", label: "Vídeos" },
  { to: "/sobre", label: "Sobre" },
];

const Header = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const path =
    location.pathname.length > 1
      ? location.pathname.replace(/\/+$/, "")
      : location.pathname;
  const isActive = (to: string) => path === to;

  return (
    <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/25">
              <span className="text-primary-foreground font-black text-sm tracking-tight">
                MTNA
              </span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-md bg-secondary flex items-center justify-center">
              <span className="text-secondary-foreground font-bold text-xs">
                ½
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg leading-tight">
              MTNA
            </span>
            <span className="text-xs text-muted-foreground">
              Domine as Frações
            </span>
          </div>
        </Link>

        <nav
          aria-label="Menu principal"
          className="hidden xl:flex items-center gap-3 text-sm"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={isActive(link.to) ? "page" : undefined}
              className={
                isActive(link.to)
                  ? "text-foreground font-semibold whitespace-nowrap"
                  : "text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="xl:hidden inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
          aria-expanded={open}
          aria-controls="menu-principal-movel"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          Menu
        </button>
      </div>

      {open && (
        <nav
          id="menu-principal-movel"
          aria-label="Menu principal"
          className="xl:hidden border-t bg-card animate-fade-in"
        >
          <ul className="container mx-auto px-4 py-3 grid sm:grid-cols-2 gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.to) ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2.5 ${
                    isActive(link.to)
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-foreground/80 hover:bg-muted"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
