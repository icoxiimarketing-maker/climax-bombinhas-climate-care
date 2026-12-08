import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import logoAsset from "@/assets/climax-logo.png.asset.json";
import carroAsset from "@/assets/carro-climax.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clímax Refrigeração e Climatização | Bombinhas - SC" },
      {
        name: "description",
        content:
          "Instalação, manutenção, limpeza, higienização, conserto e venda de ar-condicionado em Bombinhas, Porto Belo, Itapema e região. Fale com a Clímax no WhatsApp.",
      },
      { property: "og:title", content: "Clímax Refrigeração e Climatização" },
      {
        property: "og:description",
        content: "Bons ventos nos levam até você. Ar-condicionado no litoral de Santa Catarina.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NUM = "5547999154583";
const wa = (msg: string) => `https://wa.me/${NUM}?text=${encodeURIComponent(msg)}`;
const WHATS = wa("Olá! Vim pelo site da Clímax e gostaria de um orçamento.");
const PHONE = "(47) 99915-4583";
const INSTA = "https://www.instagram.com/climaxarcondicionados/";

const services: [string, string, string][] = [
  ["Instalação de ar-condicionado", "Instalação completa e segura de split e outros modelos, com posicionamento correto das unidades e acabamento caprichado.", "Olá! Gostaria de um orçamento para INSTALAÇÃO de ar-condicionado."],
  ["Manutenção preventiva", "Revisão periódica que evita defeitos, mantém o aparelho gelando e reduz o consumo de energia.", "Olá! Gostaria de um orçamento para MANUTENÇÃO de ar-condicionado."],
  ["Limpeza de ar-condicionado", "Limpeza de filtros, serpentinas e bandeja. Acaba com o mau cheiro e devolve a força do vento gelado.", "Olá! Gostaria de um orçamento para LIMPEZA de ar-condicionado."],
  ["Higienização completa", "Remoção de fungos, ácaros e bactérias com produtos próprios. Ar mais puro para quem tem alergia ou crianças em casa.", "Olá! Gostaria de um orçamento para HIGIENIZAÇÃO de ar-condicionado."],
  ["Conserto", "Aparelho não gela, pinga, faz barulho ou não liga? Fazemos o diagnóstico e o reparo.", "Olá! Meu ar-condicionado está com problema e gostaria de um CONSERTO."],
  ["Venda de aparelhos", "Ajudamos a escolher a potência (BTUs) certa para o seu ambiente e entregamos o aparelho já instalado.", "Olá! Gostaria de comprar um aparelho de ar-condicionado."],
];

const cities = [
  ["Bombinhas", "Instalação, limpeza e manutenção de ar-condicionado em casas, pousadas e apartamentos de temporada."],
  ["Porto Belo", "Higienização e conserto de ar-condicionado residencial e comercial em Porto Belo."],
  ["Itapema", "Instalação de split e manutenção preventiva em prédios, apartamentos e lojas de Itapema."],
  ["Balneário Camboriú", "Limpeza, higienização e venda de aparelhos de ar-condicionado em Balneário Camboriú."],
  ["Camboriú", "Atendimento a domicílio para instalação e conserto de ar-condicionado em Camboriú."],
  ["Vale do Itajaí", "Mora na região e não viu sua cidade? Chame no WhatsApp e confirme o atendimento."],
];

const steps = [
  ["Chame no WhatsApp", "Conte o serviço que precisa, sua cidade e, se souber, o modelo do aparelho."],
  ["Receba o orçamento", "Passamos o valor sem compromisso e combinamos o melhor dia e horário para você."],
  ["Ambiente climatizado", "Vamos até você, fazemos o serviço com cuidado e deixamos tudo limpo e funcionando."],
];

const faq = [
  ["Quais cidades a Clímax atende?", "Atendemos Bombinhas, Porto Belo, Itapema, Balneário Camboriú, Camboriú e a região do Vale do Itajaí, em Santa Catarina. Se a sua cidade não está na lista, chame no WhatsApp para confirmar."],
  ["De quanto em quanto tempo devo limpar o ar-condicionado?", "Os filtros devem ser lavados a cada 15 a 30 dias. A higienização completa é recomendada a cada 6 meses em uso normal, ou com mais frequência em comércios e perto da praia, onde a maresia acelera o desgaste."],
  ["Meu ar-condicionado está com cheiro ruim. O que pode ser?", "Geralmente é acúmulo de fungos e bactérias na serpentina e na bandeja. Uma higienização completa resolve o cheiro e deixa o ar mais saudável."],
  ["O aparelho está pingando água dentro de casa. Tem conserto?", "Sim. Normalmente o problema é dreno entupido, sujeira acumulada ou instalação com desnível. Fazemos o diagnóstico e corrigimos."],
  ["Vocês vendem aparelhos de ar-condicionado?", "Sim. Ajudamos a escolher o aparelho com a potência certa para o seu ambiente e fazemos a instalação completa."],
  ["Como peço um orçamento?", `É só chamar no WhatsApp ${PHONE} contando o serviço, a cidade e o modelo do aparelho. Respondemos com o orçamento e agendamos a visita.`],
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

function QuoteForm() {
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("Bombinhas");
  const [servico, setServico] = useState("Instalação");
  const [det, setDet] = useState("");
  const field = "mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-hidden focus:border-ice";
  return (
    <form
      className="grid gap-4 rounded-3xl bg-secondary p-6 md:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const msg = `Olá! Meu nome é ${nome || "(sem nome)"}. Sou de ${cidade} e gostaria de um orçamento para: ${servico}.${det ? ` Detalhes: ${det}` : ""}`;
        window.open(wa(msg), "_blank", "noopener");
      }}
    >
      <label className="text-sm font-medium">Seu nome
        <input className={field} value={nome} onChange={(e) => setNome(e.target.value)} required />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">Cidade
          <select className={field} value={cidade} onChange={(e) => setCidade(e.target.value)}>
            {["Bombinhas", "Porto Belo", "Itapema", "Balneário Camboriú", "Camboriú", "Outra cidade do Vale do Itajaí"].map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">Serviço
          <select className={field} value={servico} onChange={(e) => setServico(e.target.value)}>
            {["Instalação", "Manutenção", "Limpeza", "Higienização", "Conserto", "Compra de aparelho"].map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
      </div>
      <label className="text-sm font-medium">Detalhes (opcional)
        <textarea className={field} rows={3} value={det} onChange={(e) => setDet(e.target.value)} />
      </label>
      <button type="submit" className="rounded-full bg-accent px-7 py-4 font-bold text-accent-foreground transition-transform hover:scale-[1.02]">
        Enviar pelo WhatsApp
      </button>
      <p className="text-xs text-muted-foreground">Nenhum dado fica salvo no site. A conversa acontece só no seu WhatsApp.</p>
    </form>
  );
}

function Index() {
  const ext = { target: "_blank", rel: "noreferrer" } as const;
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-border bg-background/75 px-4 py-2.5 backdrop-blur-md">
          <a href="#" className="flex items-center gap-3">
            <Logo className="h-11 w-auto" priority />
          </a>
          <div className="hidden gap-7 text-sm font-medium md:flex">
            <a href="#servicos" className="hover:text-ice">Serviços</a>
            <a href="#cidades" className="hover:text-ice">Onde atendemos</a>
            <a href="#como" className="hover:text-ice">Como funciona</a>
            <a href="#faq" className="hover:text-ice">Dúvidas</a>
            <a href="#contato" className="hover:text-ice">Contato</a>
          </div>
          <a href={WHATS} {...ext} className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-foreground hover:bg-ice hover:text-ice-foreground">
            Orçamento
          </a>
        </nav>
      </header>

      <section className="relative overflow-hidden bg-primary px-4 pb-16 pt-32 text-primary-foreground md:pt-40">
        <div aria-hidden className="absolute -bottom-40 -left-24 h-[520px] w-[520px] rounded-full bg-ice/25 blur-3xl" />
        <div aria-hidden className="absolute -right-28 -top-32 h-[440px] w-[440px] rounded-full bg-accent/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-ice">
              Atendimento em Bombinhas, Porto Belo, Itapema e região
            </p>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[0.98] tracking-tight md:text-7xl">
              Ar-condicionado <span className="text-ice">gelando</span> no calor do litoral <span className="text-accent">catarinense</span>
            </h1>
            <p className="mt-6 font-display text-lg italic text-primary-foreground/80">Bons ventos nos levam até você</p>
            <p className="mt-4 max-w-xl text-lg text-primary-foreground/75">
              Instalação, manutenção, limpeza, higienização, conserto e venda de aparelhos de ar-condicionado. A gente vai até a sua casa, apartamento ou empresa.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATS} {...ext} className="rounded-full bg-accent px-7 py-4 font-bold text-accent-foreground transition-transform hover:scale-105">Chamar no WhatsApp →</a>
              <a href={INSTA} {...ext} className="rounded-full border border-primary-foreground/30 px-7 py-4 font-bold hover:border-ice hover:text-ice">Instagram</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-primary-foreground/70">
              {["Atendimento a domicílio", "Orçamento sem compromisso", "Residencial e comercial"].map((t) => (
                <li key={t} className="flex items-center gap-2"><span className="text-ice">✓</span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-center gap-6">
            <Logo className="h-40 w-auto md:h-56" priority />
            <div className="grid w-full grid-cols-2 gap-3">
              <div className="rounded-3xl border border-accent/40 bg-accent/10 p-5">
                <div className="font-display text-4xl font-extrabold text-accent md:text-5xl">36°C</div>
                <div className="mt-1 text-sm text-primary-foreground/70">lá fora, no verão</div>
              </div>
              <div className="rounded-3xl border border-ice/40 bg-ice/10 p-5">
                <div className="font-display text-4xl font-extrabold text-ice md:text-5xl">22°C</div>
                <div className="mt-1 text-sm text-primary-foreground/70">aqui dentro, com a Clímax</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border bg-accent py-4 text-accent-foreground">
        <div className="animate-drift flex w-max gap-10 whitespace-nowrap font-display text-xl font-semibold">
          {Array.from({ length: 2 }).flatMap((_, i) =>
            ["Split Hi-Wall", "Split Inverter", "Janela", "Cassete", "Piso-teto", "Residencial", "Comercial"].flatMap((w, j) => [
              <span key={`${i}-${j}`}>{w}</span>,
              <span key={`${i}-${j}-s`}>✦</span>,
            ]),
          )}
        </div>
      </div>

      <section id="servicos" className="px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-ice">Nossos serviços</p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight md:text-6xl">
            Tudo para o seu ar-condicionado, do começo ao fim
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">Da escolha do aparelho à manutenção de rotina: um só contato para deixar o seu ambiente sempre fresco.</p>
          <div className="mt-14 divide-y divide-border border-y border-border">
            {services.map(([t, d, m], i) => (
              <div key={t} className="group grid gap-4 py-8 md:grid-cols-[60px_1fr_1.2fr_auto] md:items-center">
                <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl font-semibold transition-transform group-hover:translate-x-2 md:text-3xl">{t}</h3>
                <p className="text-muted-foreground">{d}</p>
                <a href={wa(m)} {...ext} className="justify-self-start rounded-full border border-border px-5 py-2 text-sm font-bold hover:border-ice hover:text-ice">Pedir orçamento</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-6xl gap-10 rounded-[2.5rem] bg-primary p-8 text-primary-foreground md:grid-cols-2 md:p-14">
          <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            Perto da praia, a <span className="text-accent">maresia</span> castiga o seu ar-condicionado
          </h2>
          <div>
            <p className="text-primary-foreground/75">O ar salgado do litoral corrói a unidade externa e a umidade favorece fungos na interna. Com manutenção em dia, o aparelho dura mais e gasta menos.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Menos gasto na conta de luz", "Ar limpo e saudável", "Aparelho dura mais", "Proteção contra a maresia"].map((t) => (
                <li key={t} className="rounded-2xl border border-ice/30 px-4 py-3 text-sm font-medium"><span className="text-ice">✦ </span>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="cidades" className="px-4 pb-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-ice">Onde atendemos</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-6xl">Ar-condicionado no litoral de Santa Catarina</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">Bons ventos nos levam até você: atendemos a Costa Esmeralda, Balneário Camboriú e o Vale do Itajaí.</p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map(([c, d], i) => (
              <div key={c} className={`rounded-3xl p-7 ${i === 0 ? "bg-accent text-accent-foreground" : "bg-secondary"}`}>
                <h3 className="font-display text-2xl font-semibold">{c}</h3>
                <p className="mt-2 text-sm opacity-80">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="como" className="px-4 pb-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-ice">Simples e rápido</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-6xl">Do primeiro “oi” ao vento gelado</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <div key={t} className={`rounded-3xl p-8 ${i === 1 ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
                <div className="font-display text-6xl font-extrabold text-accent">{i + 1}</div>
                <h3 className="mt-10 font-display text-2xl font-semibold">{t}</h3>
                <p className="mt-2 opacity-75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <img src={carroAsset.url} alt="Carro da Clímax Refrigeração e Climatização com adesivo no vidro traseiro e o WhatsApp (47) 99915-4583" width={1600} height={900} loading="lazy" className="aspect-video w-full rounded-[2rem] object-cover" />
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-ice">Estamos na rua</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-5xl">Viu esse carro por aí? É a Clímax chegando!</h2>
            <p className="mt-4 text-muted-foreground">Rodamos todos os dias por Bombinhas, Porto Belo, Itapema e Balneário Camboriú. Se o seu ar-condicionado precisa de atenção, é bem provável que a gente já esteja pertinho.</p>
            <a href={wa("Olá! Vi o carro da Clímax e gostaria de um orçamento.")} {...ext} className="mt-6 inline-flex rounded-full bg-accent px-7 py-4 font-bold text-accent-foreground hover:scale-105">{PHONE}</a>
          </div>
        </div>
      </section>

      <section id="contato" className="px-4 pb-24">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-ice">Orçamento rápido</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-5xl">Preencha e fale direto com a gente no WhatsApp</h2>
            <p className="mt-4 text-muted-foreground">Sua mensagem já vai pronta. É só tocar em enviar.</p>
            <div className="mt-8 grid gap-3">
              <a href={WHATS} {...ext} className="rounded-3xl bg-primary p-6 text-primary-foreground hover:ring-2 hover:ring-ice">
                <span className="text-sm text-primary-foreground/60">WhatsApp</span>
                <div className="font-display text-2xl font-bold text-ice">{PHONE}</div>
              </a>
              <a href={INSTA} {...ext} className="rounded-3xl bg-primary p-6 text-primary-foreground hover:ring-2 hover:ring-accent">
                <span className="text-sm text-primary-foreground/60">Instagram · veja nossos trabalhos</span>
                <div className="font-display text-2xl font-bold text-accent">@climaxarcondicionados</div>
              </a>
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>

      <section id="faq" className="px-4 pb-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-ice">Dúvidas frequentes</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-6xl">Perguntas sobre ar-condicionado</h2>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {faq.map(([q, a]) => (
              <details key={q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
                  {q}<span className="shrink-0 text-2xl text-accent transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 border-t border-border px-4 py-10 text-sm text-muted-foreground md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <Logo className="h-16 w-auto" />
          <span className="font-display text-xs italic tracking-wide">Bons ventos nos levam até você</span>
        </div>
        <div className="flex flex-col items-start gap-1 md:items-end">
          <a href={WHATS} {...ext} className="font-semibold text-ice hover:underline">WhatsApp {PHONE}</a>
          <a href={INSTA} {...ext} className="hover:text-ice">@climaxarcondicionados</a>
          <span>Bombinhas · Porto Belo · Itapema · Balneário Camboriú · Camboriú</span>
        </div>
      </footer>

      <a href={WHATS} {...ext} className="fixed bottom-5 right-5 z-50 rounded-full bg-accent px-5 py-3 font-bold text-accent-foreground shadow-lg hover:scale-105">
        Fale com a gente! 👋
      </a>
    </div>
  );
}
