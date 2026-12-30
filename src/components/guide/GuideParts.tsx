import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";

type GuideLayoutProps = {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  toc: { id: string; label: string }[];
  children: ReactNode;
};

export const GuideLayout = ({
  eyebrow,
  title,
  intro,
  toc,
  children,
}: GuideLayoutProps) => (
  <div className="bg-background">
    <Header />
    <main className="container mx-auto px-4 py-10 md:py-14">
      <article className="max-w-3xl mx-auto [font-variant-ligatures:none]">
        <header className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            {eyebrow}
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight mb-5">
            {title}
          </h1>
          <div className="text-lg text-muted-foreground leading-relaxed space-y-3">
            {intro}
          </div>
        </header>

        <nav
          aria-label="Nesta página"
          className="mb-12 rounded-2xl border bg-card p-5 md:p-6"
        >
          <h2 className="font-display font-bold mb-3">Nesta página</h2>
          <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm list-decimal list-inside marker:text-primary marker:font-semibold">
            {toc.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-foreground/80 hover:text-primary hover:underline underline-offset-4"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-12">{children}</div>
      </article>
    </main>
  </div>
);

export const Section = ({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) => (
  <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-28">
    <h2
      id={`${id}-titulo`}
      className="font-display text-2xl md:text-3xl font-bold mb-4"
    >
      {title}
    </h2>
    <div className="space-y-4 text-base md:text-lg leading-relaxed text-foreground/90 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-8 [&_h3]:text-foreground [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2">
      {children}
    </div>
  </section>
);

export const Example = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <div className="rounded-2xl border-l-4 border-secondary bg-secondary/5 p-5 md:p-6">
    <p className="text-sm font-semibold uppercase tracking-wide text-secondary mb-2">
      Exemplo resolvido
    </p>
    <p className="font-display font-bold text-lg mb-3">{title}</p>
    <div className="space-y-2 text-base [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-1.5">
      {children}
    </div>
  </div>
);

export const Note = ({ children }: { children: ReactNode }) => (
  <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 text-base">
    {children}
  </div>
);

export const Math = ({ children }: { children: ReactNode }) => (
  <span className="font-semibold whitespace-nowrap text-foreground">
    {children}
  </span>
);

export const Frac = ({ n, d }: { n: ReactNode; d: ReactNode }) => (
  <span className="inline-flex flex-col items-stretch text-center align-middle mx-1 font-semibold leading-tight whitespace-nowrap text-foreground">
    <span className="px-1.5 pb-0.5">{n}</span>
    <span className="sr-only"> sobre </span>
    <span className="px-1.5 pt-0.5 border-t-2 border-current">{d}</span>
  </span>
);

export const Eq = ({ children }: { children: ReactNode }) => (
  <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 py-2 text-center font-semibold">
    {children}
  </p>
);

export const NextSteps = ({
  links,
}: {
  links: { to: string; title: string; text: string }[];
}) => (
  <section aria-labelledby="proximos-passos" className="border-t pt-10">
    <h2
      id="proximos-passos"
      className="font-display text-2xl md:text-3xl font-bold mb-5"
    >
      Continuar a aprender
    </h2>
    <div className="grid sm:grid-cols-2 gap-4">
      {links.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className="group rounded-2xl border bg-card p-5 card-hover"
        >
          <span className="font-display font-bold flex items-center gap-2 mb-1">
            {link.title}
            <ArrowRight className="w-4 h-4 text-primary transition-transform group-hover:translate-x-1" />
          </span>
          <span className="text-sm text-muted-foreground">{link.text}</span>
        </Link>
      ))}
    </div>
  </section>
);
