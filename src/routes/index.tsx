import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/logo-ref.png.asset.json";
import abertura from "@/assets/abertura.jpg.asset.json";
import tecnico from "@/assets/tecnico.jpg.asset.json";
import sInst from "@/assets/s-instalacao.jpg.asset.json";
import sMan from "@/assets/s-manutencao.jpg.asset.json";
import sVen from "@/assets/s-venda.jpg.asset.json";
import sPmoc from "@/assets/s-pmoc.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clímax Refrigeração e Climatização | Bombinhas - SC" },
      { name: "description", content: "Conserto, instalação, manutenção e venda de ar-condicionado em Bombinhas e região. Fale com a Clímax no WhatsApp." },
      { property: "og:title", content: "Clímax Refrigeração e Climatização" },
      { property: "og:description", content: "Conserto de ar-condicionado em Bombinhas e região!" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const WHATS = `https://wa.me/5547999154583?text=${encodeURIComponent("Olá! Gostaria de um orçamento com a Climax.")}`;
const ext = { target: "_blank", rel: "noreferrer" } as const;

const services = [
  [sInst.url, "Instalação de ar-condicionado", "Split, multi-split, cassete e piso-teto, com acabamento limpo e tubulação discreta."],
  [sMan.url, "Manutenção e higienização", "Limpeza completa, preventiva e corretiva — ar puro e menos consumo de energia."],
  [sVen.url, "Venda de aparelhos", "Ar-condicionado das melhores marcas com orientação para escolher a potência certa e instalação inclusa."],
  [sPmoc.url, "Projetos e PMOC", "Dimensionamento de sistemas e plano de manutenção para empresas."],
];

const reviews = [
  ["Mariana Souza", "há 2 semanas", "bg-ice", "Instalaram o split na nossa casa em Bombas com muito capricho. Pontuais, limpos e explicaram tudo. Recomendo!"],
  ["Ricardo Lima", "há 1 mês", "bg-brand-red", "Meu ar parou em plena temporada e resolveram no mesmo dia. Atendimento rápido e preço justo."],
  ["Fernanda Alves", "há 2 meses", "bg-primary", "Fizeram a higienização dos aparelhos da pousada. Ficou outro ar, sem cheiro e gelando muito melhor."],
];

const cities = ["Bombinhas", "Ipanema", "Meia Praia", "Porto Belo", "Balneário Camboriú"];

function Index() {
  return (
    <div id="top" className="bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-brand-red bg-primary/95 shadow-lg backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-primary-foreground">
          <a href="#top" aria-label="Climax — início" className="flex shrink-0 items-center gap-3">
            <img src={logo.url} alt="Climax Refrigeração e Climatização" width={80} height={80} className="size-16 object-contain md:size-20" />
            <span className="hidden text-xs italic text-primary-foreground/80 lg:block">Bons ventos nos levam até você</span>
          </a>
          <nav className="hidden gap-10 text-base font-medium md:flex">
            <a href="#servicos" className="opacity-90 transition hover:text-ice hover:opacity-100">Serviços</a>
            <a href="#avaliacoes" className="opacity-90 transition hover:text-ice hover:opacity-100">Avaliações</a>
            <a href="#contato" className="opacity-90 transition hover:text-ice hover:opacity-100">Contato</a>
          </nav>
          <a href={WHATS} {...ext} className="rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-whatsapp-foreground transition hover:brightness-110">Orçamento</a>
        </div>
      </header>

      <section className="relative flex min-h-[540px] scroll-mt-20 items-end overflow-hidden bg-primary sm:min-h-[620px] md:min-h-[92vh]">
        <img src={abertura.url} alt="Técnico realizando manutenção em ar-condicionado" width={1792} height={1008} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[75%_center]" />
        <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/70 to-primary/25 md:from-primary md:via-primary/40 md:to-primary/10" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-10 pt-28 text-primary-foreground md:pb-16 md:pt-40">
          <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-ice sm:text-xs">Refrigeração &amp; Climatização · Bombinhas – SC</p>
          <h1 className="max-w-4xl font-display text-4xl font-light leading-[1.05] sm:text-5xl md:text-8xl">
            Conserto de ar-condicionado em <em className="text-ice">Bombinhas e região!</em>
          </h1>
          <div className="mt-6 flex flex-col gap-5 sm:mt-10 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-sm text-primary-foreground/80 md:text-base">Instalação, manutenção e projetos para casas, pousadas e comércios — feito com cuidado, do primeiro contato ao último ajuste.</p>
            <a href={WHATS} {...ext} className="inline-flex w-fit items-center gap-3 rounded-full bg-whatsapp px-7 py-4 text-sm font-semibold text-whatsapp-foreground shadow-lg transition hover:brightness-110">Solicitar orçamento grátis →</a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center md:py-32">
        <img src={tecnico.url} alt="Técnico da Climax instalando condensadora" loading="lazy" className="aspect-[4/5] w-full rounded-sm object-cover" />
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Quem somos</p>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-5xl">Maresia, calor e umidade pedem um cuidado <em>diferente</em>.</h2>
          <p className="mt-6 text-muted-foreground">A Climax conhece o clima do litoral catarinense. Escolhemos equipamentos e materiais que resistem à maresia, e entregamos instalações limpas, silenciosas e duráveis — com atendimento rápido, inclusive na alta temporada.</p>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t pt-8">
            {[["+1.500", "equipamentos instalados"], ["24h", "retorno no orçamento"], ["100%", "atendimento local"]].map(([n, l]) => (
              <div key={n}><dt className="font-display text-3xl">{n}</dt><dd className="mt-1 text-xs text-muted-foreground">{l}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Onde atendemos</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 font-display text-xl md:text-2xl">
            {cities.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </section>

      <section id="servicos" className="bg-primary py-24 text-primary-foreground md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-xl font-display text-4xl font-light md:text-6xl">Serviços</h2>
            <p className="max-w-sm text-primary-foreground/70">Da casa de praia ao escritório, o conforto certo para cada ambiente.</p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([img, t, d], i) => (
              <article key={t} className="group">
                <div className="overflow-hidden rounded-sm">
                  <img src={img} alt={t} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <p className="mt-5 text-xs text-ice">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-display text-2xl">{t}</h3>
                <p className="mt-2 text-sm text-primary-foreground/70">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="avaliacoes" aria-labelledby="avaliacoes-titulo" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="avaliacoes-titulo" className="font-display text-4xl font-light md:text-6xl">Avaliações</h2>
          <p className="max-w-sm text-muted-foreground">A experiência de quem confia na Climax.</p>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">Avaliações ilustrativas de exemplo.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reviews.map(([n, w, c, t]) => (
            <article key={n} className="rounded-2xl border bg-card p-6 shadow-xs">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className={`flex size-11 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-primary-foreground ${c}`}>{n.charAt(0)}</span>
                <div className="min-w-0">
                  <h3 className="truncate font-medium">{n}</h3>
                  <p className="text-xs text-muted-foreground">{w}</p>
                </div>
              </div>
              <p className="mt-4 text-lg tracking-widest text-star" aria-label="5 de 5 estrelas">★★★★★</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contato" className="bg-sand">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-24 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-2xl font-display text-4xl font-light leading-tight md:text-6xl">Vamos deixar seu ambiente <em>no clima certo</em>?</h2>
          <a href={WHATS} {...ext} className="inline-flex w-fit rounded-full bg-whatsapp px-8 py-4 text-sm font-semibold text-whatsapp-foreground transition hover:brightness-110">Chamar no WhatsApp →</a>
        </div>
      </section>

      <footer className="border-t-2 border-brand-red bg-primary py-10 pb-28 text-sm text-primary-foreground/70">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 md:flex-row md:items-center">
          <img src={logo.url} alt="Logo Climax Refrigeração e Climatização" width={112} height={112} loading="lazy" className="size-28 object-contain" />
          <span>Atendemos Bombinhas, Ipanema, Meia Praia, Porto Belo e Balneário Camboriú · SC</span>
        </div>
      </footer>

      <a href={WHATS} {...ext} aria-label="Falar no WhatsApp com a Climax" className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 sm:bottom-8 sm:right-8">
        <span className="pointer-events-none hidden rounded-full bg-primary px-4 py-2 text-xs font-medium tracking-wide text-primary-foreground opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 md:block">Fale com a gente</span>
        <span className="relative flex h-14 w-14 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp/40 motion-reduce:hidden" />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-xl ring-1 ring-black/5 transition duration-300 group-hover:scale-105 group-hover:brightness-110">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
          </span>
        </span>
      </a>
    </div>
  );
}
