import { Link } from "react-router-dom";

const links = [
  { to: "/fracoes-algebricas", label: "Frações Algébricas" },
  { to: "/sobre", label: "Sobre Nós" },
  { to: "/contacto", label: "Contacto" },
  { to: "/privacidade", label: "Política de Privacidade" },
  { to: "/cookies", label: "Política de Cookies" },
  { to: "/termos", label: "Termos de Utilização" },
];

const Footer = () => (
  <footer className="border-t bg-card/50 py-8">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
        <div className="text-center md:text-left">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} MTNA - Aprenda Frações. Desenvolvido
            por <strong>Maria Teresa Neves Antunes</strong>.
          </p>
          <p className="text-muted-foreground text-xs mt-1">
            Plataforma educativa gratuita para aprender matemática.
          </p>
        </div>
        <nav
          aria-label="Ligações do rodapé"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-medium text-foreground/80 underline-offset-4 hover:text-primary hover:underline transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="text-center text-xs text-muted-foreground border-t pt-4">
        <p>
          Contacto:{" "}
          <a
            href="mailto:mtna.fracoes@gmail.com"
            className="text-primary hover:underline"
          >
            mtna.fracoes@gmail.com
          </a>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
