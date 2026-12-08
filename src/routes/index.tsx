import { createFileRoute } from "@tanstack/react-router";
import logoAsset from "@/assets/climax-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clímax Refrigeração e Climatização | Bombinhas - SC" },
      {
        name: "description",
        content:
          "Instalação, manutenção e conserto de ar-condicionado e refrigeração em Bombinhas e região. Fale com a Clímax pelo WhatsApp.",
      },
      { property: "og:title", content: "Clímax Refrigeração e Climatização" },
      {
        property: "og:description",
        content: "O clima perfeito para sua casa e seu negócio em Bombinhas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WHATS =
  "https://wa.me/5547999154583?text=Ol%C3%A1%2C%20gostaria%20de%20um%20or%C3%A7amento";
const PHONE = "(47) 99915-4583";

const services = [
  {
    n: "01",
    t: "Instalação",
    d: "Split, multi-split e cassete instalados com acabamento limpo e tubulação embutida.",
  },
  {
    n: "02",
    t: "Manutenção preventiva",
    d: "Limpeza, higienização e revisão para o aparelho render mais e gastar menos energia.",
  },
  {
    n: "03",
    t: "Conserto",
    d: "Diagnóstico rápido e reparo de ar-condicionado, geladeiras e câmaras frias.",
  },
  {
    n: "04",
    t: "Refrigeração comercial",
    d: "Balcões, freezers e câmaras para restaurantes, mercados e pousadas da região.",
  },
];

const steps = [
  ["Você chama", "Pelo WhatsApp, em poucos minutos."],
  ["Avaliamos", "Visita técnica e orçamento claro, sem surpresa."],
  ["Resolvemos", "Serviço feito com garantia e local limpo."],
];

function Logo({ className, priority = false }: { className: string; priority?: boolean }) {
  return (
    <img
      src={logoAsset.url}
      alt="Clímax Refrigeração e Climatização"
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-border bg-background/75 px-4 py-2.5 backdrop-blur-md">
          <a href="#" className="flex items-center gap-3">
            <Logo className="h-11 w-auto" priority />
            <span className="hidden font-display text-sm font-extrabold tracking-tight sm:inline">
              Bombinhas · SC
            </span>
          </a>
          <div className="hidden gap-8 text-sm font-medium md:flex">
            <a href="#servicos" className="hover:text-ice">
              Serviços
            </a>
            <a href="#como" className="hover:text-ice">
              Como funciona
            </a>
            <a href="#contato" className="hover:text-ice">
              Contato
            </a>
          </div>
          <a
            href={WHATS}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-foreground hover:bg-ice hover:text-ice-foreground"
          >
            Orçamento
          </a>
        </nav>
      </header>

      <section className="relative overflow-hidden bg-primary px-4 pb-16 pt-32 text-primary-foreground md:pt-40">
        <div
          aria-hidden
          className="absolute -bottom-40 -left-24 h-[520px] w-[520px] rounded-full bg-ice/25 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -right-28 -top-32 h-[440px] w-[440px] rounded-full bg-accent/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl">
          <Logo className="h-36 w-auto md:h-48" priority />
          <p className="mt-8 text-sm font-medium uppercase tracking-[0.3em] text-ice">
            Bombinhas · Santa Catarina
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight md:text-8xl">
            Lá fora, verão.
            <br />
            Aqui dentro, <span className="text-ice">clima</span>
            <span className="text-accent">x</span>.
          </h1>
          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-xl text-lg text-primary-foreground/75">
              Instalação, manutenção e conserto de ar-condicionado e refrigeração para casas,
              pousadas e comércios do litoral.
            </p>
            <a
              href={WHATS}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-bold text-accent-foreground transition-transform hover:scale-105"
            >
              Falar no WhatsApp →
            </a>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-4 border-t border-primary-foreground/15 pt-8">
            {[
              ["18°", "temperatura ideal, sempre"],
              ["24h", "atendimento de urgência"],
              ["100%", "serviços com garantia"],
            ].map(([a, b]) => (
              <div key={a}>
                <div className="font-display text-3xl font-semibold text-ice md:text-5xl">{a}</div>
                <div className="mt-1 text-xs text-primary-foreground/60 md:text-sm">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border bg-accent py-4 text-accent-foreground">
        <div className="animate-drift flex w-max gap-10 whitespace-nowrap font-display text-xl font-semibold">
          {Array.from({ length: 2 }).flatMap((_, i) =>
            [
              "Split",
              "✦",
              "Inverter",
              "✦",
              "Câmara fria",
              "✦",
              "Higienização",
              "✦",
              "PMOC",
              "✦",
              "Freezers",
              "✦",
              "Bombinhas · Porto Belo · Itapema",
              "✦",
            ].map((w, j) => <span key={`${i}-${j}`}>{w}</span>),
          )}
        </div>
      </div>

      <section id="servicos" className="px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">
            O que fazemos
          </h2>
          <div className="mt-14 divide-y divide-border border-y border-border">
            {services.map((s) => (
              <div
                key={s.n}
                className="group grid gap-4 py-8 transition-colors md:grid-cols-[80px_1fr_1.2fr] md:items-center"
              >
                <span className="font-display text-sm text-accent">{s.n}</span>
                <h3 className="font-display text-2xl font-semibold transition-transform group-hover:translate-x-2 md:text-4xl">
                  {s.t}
                </h3>
                <p className="text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="como" className="px-4 pb-24">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <div
              key={t}
              className={`rounded-3xl p-8 ${i === 1 ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
            >
              <div className="font-display text-6xl font-extrabold text-accent">{i + 1}</div>
              <h3 className="mt-10 font-display text-2xl font-semibold">{t}</h3>
              <p className="mt-2 opacity-75">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contato" className="px-4 pb-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-primary px-8 py-20 text-center text-primary-foreground">
          <div
            aria-hidden
            className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-ice/25 blur-3xl"
          />
          <Logo className="relative mx-auto h-24 w-auto" />
          <h2 className="relative mt-6 font-display text-4xl font-extrabold tracking-tight md:text-6xl">
            Calor? A gente resolve.
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-primary-foreground/70">
            Peça seu orçamento sem compromisso. Atendemos Bombinhas, Porto Belo, Itapema e região.
          </p>
          <a
            href={WHATS}
            target="_blank"
            rel="noreferrer"
            className="relative mt-10 inline-flex rounded-full bg-accent px-8 py-4 font-bold text-accent-foreground transition-transform hover:scale-105"
          >
            Chamar no WhatsApp
          </a>
          <p className="relative mt-4 text-sm text-primary-foreground/60">
            ou <span className="font-semibold text-ice">{PHONE}</span>
          </p>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-10 text-sm text-muted-foreground md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <Logo className="h-16 w-auto" />
          <span className="font-display text-xs italic tracking-wide">
            Bons ventos nos levam até você
          </span>
        </div>
        <div className="flex flex-col items-start gap-1 md:items-end">
          <a href={WHATS} target="_blank" rel="noreferrer" className="font-semibold text-ice hover:underline">
            WhatsApp {PHONE}
          </a>
          <span>Bombinhas · Santa Catarina</span>
        </div>
      </footer>
    </div>
  );
}
