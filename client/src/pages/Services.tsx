
"use client";

/* SITY Creative Agency — Serviços */
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clapperboard,
  Globe,
  Megaphone,
  Palette,
  Sparkles,
} from "lucide-react";

import {
  A,
  Booking,
  Footer,
  Header,
  QuickContact,
  Reveal,
} from "@/components/sity";

const services = [
  {
    no: "01",
    icon: Palette,
    tag: "Marca",
    title: "Construa uma marca que seja reconhecida e escolhida.",
    text: "Uma marca é mais do que um logótipo. É a forma como um negócio se apresenta, comunica e permanece na memória das pessoas. Desenvolvemos identidades e estratégias que ajudam empresas a estabelecer um posicionamento claro, consistente e diferenciador.",
    items: [
      ["Estratégia de Marca", "Propósito, posicionamento, personalidade e orientação estratégica da marca."],
      ["Identidade Visual", "Logótipos, sistemas visuais, tipografia, paletas de cores e manuais de identidade."],
      ["Posicionamento de Marca", "Estratégias de diferenciação e comunicação alinhadas com o mercado e o público-alvo."],
      ["Design Gráfico", "Materiais gráficos institucionais, publicitários, promocionais e digitais."],
    ],
    cta: "Vamos construir a sua marca",
    accent: "marca",
  },
  {
    no: "02",
    icon: Megaphone,
    tag: "Comunicação Digital",
    title: "Transforme a sua presença digital em oportunidades.",
    text: "Estar presente nas plataformas digitais não é suficiente. É necessário comunicar com estratégia, consistência e relevância. Desenvolvemos soluções digitais para fortalecer a presença das marcas, aproximar públicos e gerar oportunidades comerciais.",
    items: [
      ["Gestão de Redes Sociais", "Planeamento, criação, publicação e acompanhamento estratégico de conteúdos."],
      ["Marketing Digital", "Estratégias e campanhas digitais alinhadas com os objectivos comerciais."],
      ["Publicidade Digital", "Planeamento e gestão de campanhas pagas para alcançar públicos relevantes."],
      ["Estratégia de Conteúdos", "Pilares de comunicação, calendários editoriais e orientação de conteúdos."],
    ],
    cta: "Impulsione a sua presença digital",
    accent: "digital",
  },
  {
    no: "03",
    icon: Clapperboard,
    tag: "Produção de Conteúdos",
    title: "Conteúdos que fazem as pessoas parar, sentir e agir.",
    text: "Criamos experiências visuais que transformam mensagens em histórias, produtos em experiências e ideias em conteúdos capazes de despertar interesse. Combinamos criatividade, técnica e narrativa para comunicar com impacto.",
    items: [
      ["Produção Audiovisual", "Vídeos publicitários, institucionais, promocionais, documentais e para plataformas digitais."],
      ["Fotografia", "Fotografia corporativa, comercial, de produtos, eventos e retratos profissionais."],
      ["Conteúdos Criativos", "Conteúdos visuais e narrativos adaptados às necessidades de cada marca."],
      ["Transmissão em Directo", "Transmissão audiovisual para eventos, conferências e apresentações."],
    ],
    cta: "Vamos produzir o seu próximo projecto",
    accent: "conteudos",
  },
  {
    no: "04",
    icon: Globe,
    tag: "Experiências",
    title: "Experiências que aproximam marcas e pessoas.",
    text: "Desenvolvemos soluções que combinam criatividade, tecnologia e estratégia para melhorar a forma como as marcas interagem com os seus públicos.",
    items: [
      ["Concepção e Desenvolvimento de Websites", "Experiências digitais e websites alinhados com a identidade e os objectivos da marca."],
      ["Consultoria Criativa", "Acompanhamento estratégico para melhorar a comunicação, a identidade e a orientação criativa."],
      ["Direcção Criativa", "Conceitos, narrativas e orientações visuais para campanhas, marcas e projectos."],
    ],
    cta: "Vamos desenvolver a sua ideia",
    accent: "experiencias",
  },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  const [book, setBook] = useState(false);
  const [activeService, setActiveService] = useState("marca");

  const open = () => setBook(true);

  const navigateTo = (id: string) => {
    setActiveService(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="sity services-page">
      <Header onBook={open} />

      <main>
        {/* DESTAQUE INICIAL */}
        <section className="services-hero page-hero dark">
          <div className="services-hero-glow" />
          <img className="page-hero-sym" src={A.symbol} alt="" />

          <div className="wrap services-hero-inner">
            <Reveal className="services-hero-copy">
              <div className="services-eyebrow">
                <span className="services-eyebrow-dot" />
                O QUE FAZEMOS
                <span className="services-eyebrow-line" />
                <span>01 — 04</span>
              </div>

              <h1 className="h1">
                Soluções criativas para negócios que querem{" "}
                <span className="hl">evoluir.</span>
              </h1>

              <p className="lead">
                Cada negócio apresenta desafios diferentes. Por isso,
                desenvolvemos soluções que combinam estratégia, criatividade
                e execução, adaptadas aos objectivos e necessidades de cada
                cliente.
              </p>

              <div className="services-hero-actions">
                <button className="btn btn-o" onClick={() => navigateTo("marca")}>
                  Explorar serviços <ArrowRight size={17} />
                </button>
                <span className="services-hero-note">
                  Estratégia. Criatividade. Resultados.
                </span>
              </div>
            </Reveal>

            <Reveal className="services-hero-side" delay={0.18}>
              <div className="services-orbit">
                <div className="services-orbit-ring ring-one" />
                <div className="services-orbit-ring ring-two" />
                <div className="services-orbit-center">
                  <img src={A.symbolWhite} alt="" />
                </div>
                <span className="orbit-label orbit-label-one">ESTRATÉGIA</span>
                <span className="orbit-label orbit-label-two">CRIATIVIDADE</span>
                <span className="orbit-label orbit-label-three">EXECUÇÃO</span>
              </div>
              <div className="services-side-caption">
                <span>01 / 04</span>
                <span>IDEIAS COM INTENÇÃO.</span>
              </div>
            </Reveal>
          </div>

          <div className="services-hero-bottom wrap">
            <span>DESLIZE PARA EXPLORAR</span>
            <div className="services-scroll-line">
              <motion.span
                animate={{ scaleY: [0, 1, 0], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <span>MAPUTO · MOÇAMBIQUE</span>
          </div>
        </section>

        {/* APRESENTAÇÃO E NAVEGAÇÃO */}
        <section className="services-overview">
          <div className="wrap services-overview-inner">
            <Reveal className="services-overview-copy">
              <p className="label">A nossa abordagem</p>
              <h2>
                Ideias diferentes.
                <br />
                <span>Uma visão integrada.</span>
              </h2>
            </Reveal>

            <Reveal className="services-overview-description" delay={0.12}>
              <p>
                Da primeira ideia à execução final, trabalhamos para que cada
                elemento da comunicação da sua marca tenha propósito,
                consistência e impacto.
              </p>
              <span>Explore as nossas áreas de especialização.</span>
            </Reveal>
          </div>

          <div className="wrap services-nav-wrap">
            <div className="services-nav" aria-label="Navegação por serviços">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <button
                    key={service.no}
                    type="button"
                    className={`services-nav-item ${
                      activeService === service.accent ? "active" : ""
                    }`}
                    onClick={() => navigateTo(service.accent)}
                  >
                    <span className="services-nav-number">{service.no}</span>
                    <Icon size={17} strokeWidth={1.7} />
                    <span>{service.tag}</span>
                    <ArrowUpRight className="services-nav-arrow" size={15} />
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ÁREAS DE SERVIÇOS */}
        {services.map((service, index) => {
          const Icon = service.icon;
          const isDark = index % 2 === 1;

          return (
            <section
              key={service.no}
              id={service.accent}
              className={`service-block ${
                isDark ? "service-block-dark" : "service-block-light"
              }`}
            >
              <div className="wrap service-block-inner">
                <Reveal className="service-intro">
                  <div className="service-heading-top">
                    <span className="service-number">{service.no}</span>
                    <span className="service-heading-rule" />
                    <span className="service-category">
                      <Icon size={15} />
                      {service.tag}
                    </span>
                  </div>

                  <h2 className="service-title">{service.title}</h2>

                  <p className="service-description">{service.text}</p>

                  <button
                    className={`btn ${
                      isDark ? "btn-o" : "btn-k"
                    } service-cta`}
                    onClick={open}
                  >
                    {service.cta}
                    <ArrowRight size={17} />
                  </button>
                </Reveal>

                <div className="service-details">
                  <div className="service-details-heading">
                    <span>O QUE ESTÁ INCLUÍDO</span>
                    <span>{service.items.length} ESPECIALIDADES</span>
                  </div>

                  <div className="service-items">
                    {service.items.map(([name, description], itemIndex) => (
                      <Reveal key={name} delay={itemIndex * 0.07}>
                        <motion.article
                          className="service-item"
                          whileHover={{ x: 7 }}
                          transition={{ duration: 0.25, ease }}
                        >
                          <span className="service-item-number">
                            {String(itemIndex + 1).padStart(2, "0")}
                          </span>

                          <div className="service-item-content">
                            <h3>{name}</h3>
                            <p>{description}</p>
                          </div>

                          <span className="service-item-arrow">
                            <ArrowUpRight size={17} />
                          </span>
                        </motion.article>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>

              <div className="service-block-watermark" aria-hidden="true">
                {service.no}
              </div>
            </section>
          );
        })}

        {/* METODOLOGIA DE TRABALHO */}
        <section className="services-process">
          <div className="wrap">
            <Reveal className="services-process-heading">
              <p className="label">Como trabalhamos</p>
              <h2>
                Do conceito à <span>realidade.</span>
              </h2>
              <p>
                Um processo pensado para transformar objectivos em soluções
                concretas.
              </p>
            </Reveal>

            <div className="services-process-grid">
              {[
                {
                  no: "01",
                  title: "Descobrir",
                  text: "Compreendemos o negócio, os desafios e os objectivos.",
                },
                {
                  no: "02",
                  title: "Estruturar",
                  text: "Definimos a estratégia, o conceito e a orientação criativa.",
                },
                {
                  no: "03",
                  title: "Criar",
                  text: "Transformamos ideias em soluções e experiências.",
                },
                {
                  no: "04",
                  title: "Entregar",
                  text: "Executamos, acompanhamos e aperfeiçoamos o resultado.",
                },
              ].map((step, index) => (
                <Reveal key={step.no} delay={index * 0.08}>
                  <motion.article
                    className="process-card"
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.3, ease }}
                  >
                    <span className="process-number">{step.no}</span>
                    <div className="process-card-icon">
                      {index === 0 ? (
                        <Sparkles size={19} />
                      ) : (
                        <Check size={19} />
                      )}
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    <span className="process-card-line" />
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CHAMADA FINAL */}
        <section className="services-final-cta">
          <img className="cta-sym" src="/sity/logos/SITY_Symbol_Black@3x.png" alt="" />

          <Reveal className="wrap services-final-inner">
            <p className="label">O próximo passo começa aqui</p>

            <h2 className="h1">
              Não sabe por onde <span className="blk">começar?</span>
            </h2>

            <p>
              Conte-nos sobre o seu negócio, os seus desafios e aquilo que
              pretende alcançar. Podemos ajudá-lo a identificar a solução
              mais adequada.
            </p>

            <button className="btn btn-k" onClick={open}>
              Fale connosco <ArrowRight size={17} />
            </button>
          </Reveal>
        </section>

        {/* <QuickContact /> */}
      </main>

      <Footer />

      <AnimatePresence>
        {book && <Booking onClose={() => setBook(false)} />}
      </AnimatePresence>

      {/* ESTILOS ESPECÍFICOS DA PÁGINA */}
      <style>{`
        .services-page {
          --services-orange: #fc6020;
          --services-ink: #171717;
          --services-muted: #888;
          overflow: hidden;
        }

        .services-page button {
          -webkit-tap-highlight-color: transparent;
        }

        .services-page button:focus-visible {
          outline: 2px solid var(--services-orange);
          outline-offset: 5px;
        }

        /* DESTAQUE INICIAL */
        .services-hero {
          position: relative;
          min-height: 690px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 145px 0 90px;
          overflow: hidden;
          isolation: isolate;
          background: #171717;
        }

        .services-hero-glow {
          position: absolute;
          width: 700px;
          height: 700px;
          right: -180px;
          top: -260px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(252, 96, 32, .15),
            rgba(252, 96, 32, .035) 42%,
            transparent 70%
          );
          pointer-events: none;
          z-index: -1;
        }

        .services-hero .page-hero-sym {
          opacity: .055;
          width: min(650px, 65vw);
          right: -100px;
          bottom: -190px;
          pointer-events: none;
        }

        .services-hero-inner {
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(280px, .8fr);
          align-items: center;
          gap: 70px;
          position: relative;
          z-index: 1;
        }

        .services-hero-copy {
          max-width: 790px;
        }

        .services-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 30px;
          color: rgba(255,255,255,.62);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .17em;
        }

        .services-eyebrow-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--services-orange);
          box-shadow: 0 0 15px rgba(252,96,32,.65);
        }

        .services-eyebrow-line {
          width: 38px;
          height: 1px;
          background: rgba(255,255,255,.25);
        }

        .services-hero .h1 {
          max-width: 850px;
          font-size: clamp(43px, 6.3vw, 84px);
          line-height: .99;
          letter-spacing: -.065em;
          font-weight: 600;
          margin: 0;
        }

        .services-hero .hl {
          color: var(--services-orange);
        }

        .services-hero .lead {
          max-width: 580px;
          margin-top: 27px;
          color: rgba(255,255,255,.61);
          font-size: 15px;
          line-height: 1.85;
        }

        .services-hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 22px;
          margin-top: 35px;
        }

        .services-hero-note {
          color: rgba(255,255,255,.43);
          font-size: 10px;
          letter-spacing: .08em;
        }

        /* ELEMENTO GRÁFICO */
        .services-hero-side {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .services-orbit {
          position: relative;
          width: min(360px, 30vw);
          aspect-ratio: 1;
          display: grid;
          place-items: center;
        }

        .services-orbit-ring {
          position: absolute;
          inset: 9%;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 50%;
        }

        .services-orbit .ring-two {
          inset: 23%;
          border-color: rgba(252,96,32,.35);
          border-style: dashed;
          animation: services-orbit-spin 35s linear infinite;
        }

        .services-orbit .ring-one::before,
        .services-orbit .ring-one::after {
          content: "";
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--services-orange);
        }

        .services-orbit .ring-one::before {
          top: 15%;
          left: 13%;
        }

        .services-orbit .ring-one::after {
          right: 8%;
          bottom: 30%;
          width: 5px;
          height: 5px;
          background: white;
        }

        .services-orbit-center {
          width: 108px;
          height: 108px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: var(--services-orange);
          box-shadow: 0 0 90px rgba(252,96,32,.2);
        }

        .services-orbit-center img {
          width: 48px;
          height: 48px;
          object-fit: contain;
        }

        .orbit-label {
          position: absolute;
          color: rgba(255,255,255,.55);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: .16em;
        }

        .orbit-label-one {
          top: 8%;
          left: 50%;
          transform: translateX(-50%);
        }

        .orbit-label-two {
          right: -5%;
          top: 54%;
        }

        .orbit-label-three {
          left: 0;
          bottom: 17%;
        }

        .services-side-caption {
          width: 100%;
          display: flex;
          justify-content: space-between;
          color: rgba(255,255,255,.38);
          font-size: 9px;
          letter-spacing: .12em;
          margin-top: 15px;
        }

        .services-hero-bottom {
          position: absolute;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 15px;
          color: rgba(255,255,255,.35);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: .17em;
        }

        .services-scroll-line {
          height: 25px;
          width: 1px;
          background: rgba(255,255,255,.17);
          overflow: hidden;
        }

        .services-scroll-line span {
          display: block;
          width: 100%;
          height: 100%;
          background: var(--services-orange);
          transform-origin: top;
        }

        @keyframes services-orbit-spin {
          to { transform: rotate(360deg); }
        }

        /* APRESENTAÇÃO */
        .services-overview {
          padding: 105px 0 45px;
          background: #f7f7f5;
          color: var(--services-ink);
        }

        .services-overview-inner {
          display: grid;
          grid-template-columns: 1fr .7fr;
          align-items: end;
          gap: 70px;
        }

        .services-overview .label {
          color: var(--services-orange);
        }

        .services-overview h2 {
          margin: 17px 0 0;
          font-size: clamp(35px, 4.5vw, 58px);
          line-height: 1.05;
          letter-spacing: -.055em;
          font-weight: 600;
        }

        .services-overview h2 span {
          color: #a5a5a1;
        }

        .services-overview-description {
          max-width: 430px;
          padding-bottom: 5px;
        }

        .services-overview-description p {
          color: #656565;
          font-size: 14px;
          line-height: 1.9;
          margin: 0;
        }

        .services-overview-description span {
          display: block;
          margin-top: 18px;
          color: #999;
          font-size: 10px;
          letter-spacing: .06em;
        }

        /* NAVEGAÇÃO RÁPIDA */
        .services-nav-wrap {
          margin-top: 65px;
        }

        .services-nav {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border-top: 1px solid #dededb;
          border-bottom: 1px solid #dededb;
        }

        .services-nav-item {
          position: relative;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 23px 15px;
          border: 0;
          border-right: 1px solid #dededb;
          background: transparent;
          color: #666;
          cursor: pointer;
          text-align: left;
          transition: color .25s ease, background .25s ease;
        }

        .services-nav-item:first-child {
          border-left: 1px solid #dededb;
        }

        .services-nav-item:hover,
        .services-nav-item.active {
          color: var(--services-orange);
          background: rgba(252,96,32,.035);
        }

        .services-nav-number {
          color: #aaa;
          font-size: 9px;
          font-weight: 700;
        }

        .services-nav-item > span:not(.services-nav-number) {
          font-size: 12px;
          font-weight: 600;
        }

        .services-nav-arrow {
          margin-left: auto;
          opacity: .35;
          transition: transform .25s ease, opacity .25s ease;
        }

        .services-nav-item:hover .services-nav-arrow {
          opacity: 1;
          transform: translate(2px, -2px);
        }

        /* SECÇÕES DE SERVIÇOS */
        .service-block {
          position: relative;
          padding: clamp(85px, 10vw, 140px) 0;
          overflow: hidden;
          scroll-margin-top: 90px;
          isolation: isolate;
        }

        .service-block-light {
          background: #f7f7f5;
          color: var(--services-ink);
        }

        .service-block-dark {
          background: #191919;
          color: white;
        }

        .service-block-inner {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
          gap: clamp(50px, 9vw, 130px);
        }

        .service-heading-top {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 45px;
        }

        .service-number {
          color: var(--services-orange);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: .1em;
        }

        .service-heading-rule {
          width: 42px;
          height: 1px;
          background: currentColor;
          opacity: .22;
        }

        .service-category {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #999;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .14em;
          text-transform: uppercase;
        }

        .service-category svg {
          color: var(--services-orange);
        }

        .service-title {
          max-width: 570px;
          margin: 0;
          font-size: clamp(34px, 4.1vw, 56px);
          line-height: 1.08;
          letter-spacing: -.055em;
          font-weight: 600;
        }

        .service-description {
          max-width: 500px;
          margin: 25px 0 30px;
          color: #777;
          font-size: 14px;
          line-height: 1.95;
        }

        .service-block-dark .service-description {
          color: rgba(255,255,255,.55);
        }

        .service-cta {
          margin-top: 5px;
        }

        /* ELEMENTOS DE CADA SERVIÇO */
        .service-details {
          padding-top: 8px;
        }

        .service-details-heading {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          padding: 0 0 18px;
          border-bottom: 1px solid rgba(120,120,120,.25);
          color: #999;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .13em;
        }

        .service-items {
          display: flex;
          flex-direction: column;
        }

        .service-item {
          display: grid;
          grid-template-columns: 35px minmax(0, 1fr) 25px;
          align-items: center;
          gap: 17px;
          padding: 25px 17px;
          border-bottom: 1px solid rgba(120,120,120,.22);
          transition: background .25s ease, border-color .25s ease;
        }

        .service-item:hover {
          background: rgba(252,96,32,.055);
          border-bottom-color: rgba(252,96,32,.35);
        }

        .service-item-number {
          align-self: start;
          padding-top: 3px;
          color: var(--services-orange);
          font-size: 10px;
          font-weight: 700;
        }

        .service-item-content h3 {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
          line-height: 1.5;
        }

        .service-item-content p {
          max-width: 490px;
          margin: 7px 0 0;
          color: #888;
          font-size: 12px;
          line-height: 1.75;
        }

        .service-block-dark .service-item-content p {
          color: rgba(255,255,255,.48);
        }

        .service-item-arrow {
          display: grid;
          place-items: center;
          width: 29px;
          height: 29px;
          border: 1px solid rgba(130,130,130,.3);
          border-radius: 50%;
          color: var(--services-orange);
          opacity: .55;
          transition: opacity .25s ease, transform .25s ease;
        }

        .service-item:hover .service-item-arrow {
          opacity: 1;
          transform: translate(2px, -2px);
        }

        .service-block-watermark {
          position: absolute;
          right: -15px;
          bottom: -110px;
          z-index: 0;
          color: currentColor;
          opacity: .025;
          font-size: clamp(230px, 30vw, 430px);
          font-weight: 700;
          line-height: 1;
          letter-spacing: -.1em;
          pointer-events: none;
        }

        /* METODOLOGIA */
        .services-process {
          padding: 110px 0 120px;
          background: #eeeeeb;
          color: var(--services-ink);
        }

        .services-process-heading {
          max-width: 650px;
          margin-bottom: 55px;
        }

        .services-process-heading .label {
          color: var(--services-orange);
        }

        .services-process-heading h2 {
          margin: 17px 0 13px;
          font-size: clamp(38px, 5vw, 62px);
          line-height: 1.03;
          letter-spacing: -.06em;
          font-weight: 600;
        }

        .services-process-heading h2 span {
          color: var(--services-orange);
        }

        .services-process-heading > p:last-child {
          color: #777;
          font-size: 14px;
          line-height: 1.8;
        }

        .services-process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 13px;
        }

        .process-card {
          position: relative;
          min-height: 235px;
          padding: 25px 23px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          background: #f8f8f6;
          border: 1px solid rgba(0,0,0,.055);
          overflow: hidden;
          transition: border-color .3s ease;
        }

        .process-card:hover {
          border-color: rgba(252,96,32,.45);
        }

        .process-number {
          color: #aaa;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .1em;
        }

        .process-card-icon {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          margin: 25px 0 17px;
          border-radius: 50%;
          background: rgba(252,96,32,.1);
          color: var(--services-orange);
        }

        .process-card h3 {
          margin: 0;
          font-size: 19px;
          letter-spacing: -.03em;
        }

        .process-card p {
          max-width: 230px;
          margin: 9px 0 0;
          color: #858585;
          font-size: 12px;
          line-height: 1.7;
        }

        .process-card-line {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: var(--services-orange);
          transition: width .35s ease;
        }

        .process-card:hover .process-card-line {
          width: 100%;
        }

        /* CHAMADA FINAL */
        .services-final-cta {
          position: relative;
          padding: 120px 0;
          overflow: hidden;
          background: var(--services-orange);
          color: #171717;
          isolation: isolate;
        }

        .services-final-cta .cta-sym {
       ]
          width: min(600px, 65vw);
          right: -90px;
          bottom: -180px;
          pointer-events: none;
        }

        .services-final-inner {
          position: relative;
          z-index: 1;
        }

        .services-final-inner .label {
          color: rgba(0,0,0,.58);
        }

        .services-final-inner .h1 {
          max-width: 850px;
          margin: 18px 0;
          font-size: clamp(43px, 6vw, 76px);
          line-height: .99;
          letter-spacing: -.065em;
        }

        .services-final-inner .blk {
          color: white;
        }

        .services-final-inner > p:not(.label) {
          max-width: 560px;
          color: rgba(0,0,0,.67);
          font-size: 14px;
          line-height: 1.9;
          margin: 25px 0 30px;
        }

        /* ADAPTAÇÃO A ECRÃS MÉDIOS */
        @media (max-width: 900px) {
          .services-hero-inner {
            grid-template-columns: 1fr .65fr;
            gap: 25px;
          }

          .services-orbit {
            width: min(290px, 31vw);
          }

          .service-block-inner {
            gap: 55px;
            grid-template-columns: .9fr 1.1fr;
          }

          .services-process-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* ADAPTAÇÃO A TELEMÓVEIS */
        @media (max-width: 680px) {
          .services-hero {
            min-height: auto;
            padding: 135px 0 85px;
          }

          .services-hero-inner {
            grid-template-columns: 1fr;
          }

          .services-hero .h1 {
            font-size: clamp(43px, 12vw, 65px);
          }

          .services-hero .lead {
            font-size: 13px;
          }

          .services-hero-side {
            display: none;
          }

          .services-hero-bottom {
            bottom: 19px;
          }

          .services-overview {
            padding: 75px 0 35px;
          }

          .services-overview-inner {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .services-overview h2 {
            font-size: 42px;
          }

          .services-nav-wrap {
            margin-top: 40px;
          }

          .services-nav {
            grid-template-columns: repeat(2, 1fr);
          }

          .services-nav-item {
            padding: 17px 11px;
            gap: 9px;
            border-bottom: 1px solid #dededb;
          }

          .services-nav-item:nth-child(2) {
            border-right: 0;
          }

          .services-nav-item:nth-child(3),
          .services-nav-item:nth-child(4) {
            border-bottom: 0;
          }

          .services-nav-item > span:not(.services-nav-number) {
            font-size: 11px;
          }

          .service-block {
            padding: 78px 0;
            scroll-margin-top: 70px;
          }

          .service-block-inner {
            grid-template-columns: 1fr;
            gap: 48px;
          }

          .service-heading-top {
            margin-bottom: 30px;
          }

          .service-title {
            font-size: clamp(37px, 10vw, 51px);
          }

          .service-description {
            font-size: 13px;
            margin-top: 19px;
          }

          .service-item {
            grid-template-columns: 25px minmax(0, 1fr) 24px;
            gap: 11px;
            padding: 22px 5px;
          }

          .service-item-content h3 {
            font-size: 13px;
          }

          .service-item-content p {
            font-size: 11px;
          }

          .service-block-watermark {
            right: -5px;
            bottom: -40px;
            font-size: 210px;
          }

          .services-process {
            padding: 80px 0;
          }

          .services-process-heading {
            margin-bottom: 35px;
          }

          .services-process-grid {
            grid-template-columns: 1fr 1fr;
            gap: 9px;
          }

          .process-card {
            min-height: 215px;
            padding: 18px 15px;
          }

          .process-card-icon {
            margin-top: 22px;
          }

          .process-card h3 {
            font-size: 17px;
          }

          .process-card p {
            font-size: 11px;
          }

          .services-final-cta {
            padding: 85px 0;
          }

          .services-final-inner .h1 {
            font-size: clamp(43px, 11vw, 62px);
          }

          .services-final-inner > p:not(.label) {
            font-size: 13px;
          }
        }

        @media (max-width: 380px) {
          .services-process-grid {
            grid-template-columns: 1fr;
          }

          .process-card {
            min-height: 190px;
          }

          .services-nav-item {
            gap: 7px;
          }

          .services-nav-number {
            font-size: 8px;
          }
        }

        /* RESPEITO PELAS PREFERÊNCIAS DE MOVIMENTO */
        @media (prefers-reduced-motion: reduce) {
          .services-page *,
          .services-page *::before,
          .services-page *::after {
            scroll-behavior: auto !important;
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
