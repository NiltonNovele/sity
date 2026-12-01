
"use client";

/* SITY Creative Agency — Sobre Nós */

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  Handshake,
  Lightbulb,
  Rocket,
  Target,
  Users,
} from "lucide-react";

import {
  A,
  Booking,
  Footer,
  Header,
  QuickContact,
  Reveal,
  ease,
} from "@/components/sity";

/* =========================================================
   CONTEÚDO
========================================================= */

const purpose = [
  {
    icon: Target,
    number: "01",
    title: "O nosso propósito",
    description:
      "Transformar ideias em soluções criativas que acrescentam valor às marcas, às empresas e aos negócios.",
  },
  {
    icon: Rocket,
    number: "02",
    title: "A nossa missão",
    description:
      "Desenvolver soluções estratégicas e criativas que fortalecem marcas, aproximam pessoas e contribuem para o crescimento dos nossos clientes.",
  },
  {
    icon: Eye,
    number: "03",
    title: "A nossa visão",
    description:
      "Tornar a Sity uma agência criativa de referência em Moçambique e em África, reconhecida pela excelência, inovação e capacidade de transformar ideias em experiências relevantes.",
  },
];

const values = [
  {
    icon: Lightbulb,
    number: "01",
    title: "Pensamos profundamente.",
    description: "Não criamos antes de compreender.",
  },
  {
    icon: Target,
    number: "02",
    title: "Criamos com intenção.",
    description: "Cada decisão criativa tem um propósito.",
  },
  {
    icon: Handshake,
    number: "03",
    title: "Colaboramos abertamente.",
    description:
      "As melhores ideias nascem da partilha de diferentes perspetivas.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Executamos com excelência.",
    description:
      "Uma estratégia só ganha valor quando se transforma em ação.",
  },
];

const team = [
  {
    initials: "CS",
    name: "Cristiano Matias Sitoe",
    role: "Fundador e Diretor-Geral",
    description:
      "Responsável pela visão estratégica e criativa da Sity Creative Agency. Atua nas áreas de design, produção audiovisual, fotografia, comunicação digital e desenvolvimento de marcas. Combina pensamento estratégico, sensibilidade visual e criatividade para desenvolver soluções que acrescentam valor aos negócios.",
  },
  {
    initials: "SQ",
    name: "Sílvia Queco",
    role: "Assistente Executiva e Gestora de Redes Sociais",
    description:
      "Responsável pelo apoio à organização interna, acompanhamento de projetos, comunicação e gestão de redes sociais. Contribui para a consistência da comunicação, a organização dos processos e a relação entre a agência e os seus clientes.",
  },
];

/* =========================================================
   ANIMAÇÕES
========================================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

/* =========================================================
   PÁGINA
========================================================= */

export default function About() {
  const [book, setBook] = useState(false);

  const openBooking = () => setBook(true);
  const closeBooking = () => setBook(false);

  return (
    <div className="sity about-page">
      <Header onBook={openBooking} />

      <main>
        {/* =================================================
            HERO
        ================================================= */}

        <section className="about-hero">
          <div className="about-hero-noise" />

          <motion.img
            className="about-hero-symbol"
            src="/sity/logos/SITY_Horizontal_White@3x.png"
            alt=""
            aria-hidden="true"
            initial={{
              opacity: 0,
              rotate: -12,
              scale: 0.88,
            }}
            animate={{
              opacity: 0.11,
              rotate: 0,
              scale: 1,
            }}
            transition={{
              duration: 1.5,
              ease,
            }}
          />

          <div className="about-container about-hero-content">
            <motion.div
              className="about-eyebrow about-eyebrow-light"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="about-eyebrow-dot" />
              QUEM SOMOS
            </motion.div>

            <motion.h1
              className="about-display about-hero-title"
              initial={{
                opacity: 0,
                y: 35,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
                ease,
                delay: 0.1,
              }}
            >
              Uma cidade criativa
              <br />
              para marcas{" "}
              <span className="about-orange">ambiciosas.</span>
            </motion.h1>

            <div className="about-hero-bottom">
              <motion.p
                className="about-hero-description"
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 0.82,
                  y: 0,
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.3,
                  ease,
                }}
              >
                A Sity Creative Agency é uma agência criativa moçambicana que
                combina estratégia, design, comunicação digital e produção
                audiovisual para desenvolver soluções relevantes para marcas,
                empresas e organizações.
              </motion.p>

              <motion.div
                className="about-hero-location"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.65 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <span>MAPUTO</span>
                <span className="about-location-separator">/</span>
                <span>MOÇAMBIQUE</span>
              </motion.div>
            </div>
          </div>

          <div className="about-hero-index">
            <span>01</span>
            <span className="about-index-line" />
            <span>06</span>
          </div>
        </section>

        {/* =================================================
            HISTÓRIA
        ================================================= */}

        <section className="about-section about-story">
          <div className="about-container">
            <div className="about-story-grid">
              <Reveal>
                <div className="about-eyebrow">
                  <span className="about-eyebrow-dot" />
                  A NOSSA HISTÓRIA
                </div>

                <h2 className="about-heading">
                  Uma identidade.
                  <br />
                  Uma visão.
                  <br />
                  <span className="about-muted">
                    Uma cidade de possibilidades.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="about-story-copy">
                  <p className="about-intro">
                    A Sity nasceu da ligação entre identidade pessoal e visão
                    estratégica. Inspirada no apelido <strong>Sitoe</strong> e
                    na palavra inglesa <strong>City</strong>, representa um
                    ecossistema criativo onde diferentes competências,
                    perspetivas e ideias se encontram.
                  </p>

                  <p className="about-body">
                    Tal como uma cidade é construída através da colaboração
                    entre diferentes pessoas, acreditamos que as grandes marcas
                    se desenvolvem através da união entre estratégia,
                    criatividade, tecnologia e comunicação.
                  </p>

                  <p className="about-body">
                    Mais do que uma agência, a Sity pretende ser uma cidade de
                    ideias, talentos e oportunidades. Um espaço onde as marcas
                    encontram novas formas de pensar, comunicar e crescer.
                  </p>

                  <div className="about-story-signature">
                    <span className="about-signature-line" />
                    <span>IDEIAS QUE GANHAM VIDA.</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* =================================================
            PROPÓSITO, MISSÃO E VISÃO
        ================================================= */}

        <section className="about-section about-purpose">
          <div className="about-container">
            <Reveal>
              <div className="about-eyebrow about-eyebrow-light">
                <span className="about-eyebrow-dot" />
                O QUE NOS MOVE
              </div>

              <div className="about-purpose-heading">
                <h2 className="about-heading about-heading-light">
                  Para onde
                  <br />
                  <span className="about-orange">caminhamos.</span>
                </h2>

                <p className="about-purpose-intro">
                  Temos uma direção clara. Cada projeto é uma oportunidade para
                  criar algo relevante, aproximar pessoas e gerar valor.
                </p>
              </div>
            </Reveal>

            <motion.div
              className="about-purpose-grid"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              {purpose.map((item) => (
                <motion.article
                  key={item.number}
                  className="about-purpose-card"
                  variants={fadeUp}
                >
                  <div className="about-card-top">
                    <span className="about-card-number">{item.number}</span>
                    <item.icon
                      className="about-card-icon"
                      size={23}
                      strokeWidth={1.5}
                    />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <span className="about-card-accent" />
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* =================================================
            FILOSOFIA
        ================================================= */}

        <section className="about-philosophy">
          <div className="about-philosophy-symbol">
            <img src={A.symbolBlack} alt="" aria-hidden="true" />
          </div>

          <div className="about-container about-philosophy-content">
            <Reveal>
              <div className="about-eyebrow about-eyebrow-dark">
                <span className="about-eyebrow-dot" />
                A NOSSA FILOSOFIA
              </div>

              <h2 className="about-philosophy-title">
                Profissionalismo
                <br />
                <span>com proximidade.</span>
              </h2>

              <div className="about-philosophy-grid">
                <div className="about-philosophy-item">
                  <span className="about-philosophy-index">01 /</span>
                  <div>
                    <h3>Uma visão profissional.</h3>
                    <p>
                      Trabalhamos com responsabilidade, organização,
                      estratégia e rigor em cada detalhe.
                    </p>
                  </div>
                </div>

                <div className="about-philosophy-item">
                  <span className="about-philosophy-index">02 /</span>
                  <div>
                    <h3>Uma abordagem humana.</h3>
                    <p>
                      Procuramos compreender pessoas, construir relações e
                      comunicar de forma autêntica.
                    </p>
                  </div>
                </div>
              </div>

              <div className="about-philosophy-footer">
                <span />
                <p>
                  É assim que pensamos, criamos, comunicamos e trabalhamos.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* =================================================
            CULTURA E VALORES
        ================================================= */}

        <section className="about-section about-values">
          <div className="about-container">
            <Reveal>
              <div className="about-eyebrow">
                <span className="about-eyebrow-dot" />
                CULTURA E VALORES
              </div>

              <div className="about-values-heading">
                <h2 className="about-heading">
                  A forma como
                  <br />
                  <span className="about-muted">trabalhamos.</span>
                </h2>

                <p className="about-values-intro">
                  A nossa cultura orienta a forma como abordamos cada desafio.
                  É o que define a nossa maneira de pensar e o cuidado que
                  colocamos em cada entrega.
                </p>
              </div>
            </Reveal>

            <motion.div
              className="about-values-grid"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
            >
              {values.map((value) => (
                <motion.article
                  key={value.number}
                  className="about-value-card"
                  variants={fadeUp}
                >
                  <div className="about-value-top">
                    <span>{value.number}</span>
                    <value.icon
                      size={25}
                      strokeWidth={1.5}
                      className="about-value-icon"
                    />
                  </div>

                  <div className="about-value-copy">
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>

                  <div className="about-value-bottom">
                    <span />
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* =================================================
            EQUIPA
        ================================================= */}

        <section className="about-section about-team">
          <div className="about-container">
            <Reveal>
              <div className="about-eyebrow about-eyebrow-light">
                <Users size={15} strokeWidth={1.7} />
                TALENTO, VISÃO E COLABORAÇÃO
              </div>

              <div className="about-team-heading">
                <h2 className="about-heading about-heading-light">
                  As pessoas
                  <br />
                  <span className="about-orange">por detrás das ideias.</span>
                </h2>

                <p className="about-team-intro">
                  Uma equipa que combina diferentes competências, pensamento
                  estratégico e criatividade para dar vida a projetos com
                  propósito.
                </p>
              </div>
            </Reveal>

            <div className="about-team-list">
              {team.map((member, index) => (
                <Reveal key={member.name} delay={index * 0.12}>
                  <article className="about-member">
                    <div className="about-member-identity">
                      <div className="about-avatar">
                        <img src={A.symbolWhite} alt="" aria-hidden="true" />
                        <span>{member.initials}</span>
                      </div>

                      <span className="about-member-number">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="about-member-info">
                      <div className="about-member-heading">
                        <div>
                          <h3>{member.name}</h3>
                          <span className="about-member-role">
                            {member.role}
                          </span>
                        </div>

                        <ArrowRight
                          className="about-member-arrow"
                          size={21}
                          strokeWidth={1.5}
                        />
                      </div>

                      <p>{member.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            ASSINATURA / MOÇAMBIQUE PARA O MUNDO
        ================================================= */}

        <section className="about-section about-signature">
          <div className="about-container">
            <Reveal className="about-signature-inner">
              <div className="about-eyebrow">
                <span className="about-eyebrow-dot" />
                A NOSSA ORIGEM
              </div>

              <h2 className="about-display about-signature-title">
                De Moçambique
                <br />
                <span className="about-orange">para o mundo.</span>
              </h2>

              <p className="about-signature-description">
                Nascemos em Moçambique com uma visão que ultrapassa fronteiras.
                Acreditamos no potencial da criatividade africana para
                construir marcas e desenvolver projetos relevantes em
                qualquer mercado.
              </p>

              <button
                type="button"
                className="about-cta-button"
                onClick={openBooking}
              >
                <span>Vamos criar algo juntos</span>
                <span className="about-cta-icon">
                  <ArrowRight size={18} strokeWidth={1.8} />
                </span>
              </button>
            </Reveal>
          </div>
        </section>

        {/* <QuickContact /> */}
      </main>

      <Footer />

      <AnimatePresence>
        {book && <Booking onClose={closeBooking} />}
      </AnimatePresence>

      {/* =====================================================
          ESTILOS DA PÁGINA
      ===================================================== */}

      <style>{`
        .about-page {
          --about-orange: #f47b35;
          --about-black: #101010;
          --about-white: #ffffff;
          --about-muted: #888888;
          --about-border: rgba(16, 16, 16, 0.12);
          --about-dark-border: rgba(255, 255, 255, 0.15);
          background: var(--about-white);
          color: var(--about-black);
          overflow: clip;
        }

        .about-page * {
          box-sizing: border-box;
        }

        .about-container {
          width: min(1320px, calc(100% - 112px));
          margin-inline: auto;
        }

        .about-orange {
          color: var(--about-orange);
        }

        .about-muted {
          color: #929292;
        }

        .about-section {
          position: relative;
          padding: 132px 0;
        }

        .about-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 10px;
          line-height: 1.4;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: #555555;
        }

        .about-eyebrow-dot {
          display: inline-block;
          flex: 0 0 7px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--about-orange);
        }

        .about-eyebrow-light {
          color: rgba(255, 255, 255, 0.62);
        }

        .about-eyebrow-dark {
          color: rgba(16, 16, 16, 0.6);
        }

        .about-display {
          margin: 0;
          font-size: clamp(64px, 8.4vw, 122px);
          line-height: 0.96;
          letter-spacing: -0.075em;
          font-weight: 600;
        }

        .about-heading {
          margin: 0;
          font-size: clamp(43px, 5.3vw, 76px);
          line-height: 1.02;
          letter-spacing: -0.065em;
          font-weight: 600;
        }

        .about-heading-light {
          color: var(--about-white);
        }

        /* HERO */

        .about-hero {
          min-height: min(850px, 92svh);
          position: relative;
          display: flex;
          align-items: flex-end;
          overflow: hidden;
          isolation: isolate;
          background: var(--about-black);
          color: var(--about-white);
          padding: 180px 0 86px;
        }

        .about-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -2;
          background:
            radial-gradient(
              ellipse at 78% 25%,
              rgba(244, 123, 53, 0.13),
              transparent 38%
            ),
            linear-gradient(
              125deg,
              #101010 0%,
              #151515 55%,
              #0c0c0c 100%
            );
        }

        .about-hero-noise {
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: 0.035;
          pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E");
        }

        .about-hero-symbol {
          position: absolute;
          z-index: -1;
          width: clamp(280px, 43vw, 620px);
          height: auto;
          right: 4%;
          top: 8%;
          object-fit: contain;
          pointer-events: none;
          filter: grayscale(1);
        }

        .about-hero-content {
          position: relative;
          z-index: 1;
        }

        .about-hero-title {
          max-width: 1120px;
          margin-top: 42px;
        }

        .about-hero-bottom {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 48px;
          margin-top: 65px;
        }

        .about-hero-description {
          max-width: 570px;
          margin: 0;
          color: rgba(255, 255, 255, 0.8);
          font-size: clamp(15px, 1.3vw, 18px);
          line-height: 1.8;
          font-weight: 400;
        }

        .about-hero-location {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.17em;
          color: rgba(255, 255, 255, 0.65);
        }

        .about-location-separator {
          color: var(--about-orange);
        }

        .about-hero-index {
          position: absolute;
          right: 32px;
          bottom: 42px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 9px;
          letter-spacing: 0.12em;
          color: rgba(255, 255, 255, 0.45);
        }

        .about-index-line {
          display: block;
          width: 34px;
          height: 1px;
          background: var(--about-orange);
        }

        /* HISTÓRIA */

        .about-story {
          background: #ffffff;
        }

        .about-story-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.8fr;
          gap: clamp(60px, 10vw, 150px);
          align-items: start;
        }

        .about-story .about-heading {
          margin-top: 35px;
        }

        .about-story-copy {
          padding-top: 36px;
        }

        .about-intro {
          margin: 0 0 28px;
          font-size: clamp(18px, 1.8vw, 23px);
          line-height: 1.55;
          letter-spacing: -0.025em;
          font-weight: 500;
          color: #202020;
        }

        .about-intro strong {
          color: var(--about-orange);
          font-weight: 650;
        }

        .about-body {
          margin: 0 0 18px;
          color: #777777;
          font-size: 14px;
          line-height: 1.9;
        }

        .about-story-signature {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 42px;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: #555555;
        }

        .about-signature-line {
          width: 32px;
          height: 2px;
          background: var(--about-orange);
        }

        /* PROPÓSITO */

        .about-purpose {
          background: var(--about-black);
          color: var(--about-white);
        }

        .about-purpose-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 60px;
          margin-top: 35px;
        }

        .about-purpose-intro {
          max-width: 360px;
          margin: 0 0 8px;
          color: rgba(255, 255, 255, 0.58);
          font-size: 15px;
          line-height: 1.8;
        }

        .about-purpose-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-top: 76px;
        }

        .about-purpose-card {
          min-height: 275px;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 45px;
          padding: 28px 28px 32px;
          border: 1px solid var(--about-dark-border);
          background: rgba(255, 255, 255, 0.025);
          transition:
            background 0.35s ease,
            border-color 0.35s ease,
            transform 0.35s ease;
        }

        .about-purpose-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.055);
          border-color: rgba(244, 123, 53, 0.55);
        }

        .about-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .about-card-number {
          color: rgba(255, 255, 255, 0.4);
          font-size: 10px;
          letter-spacing: 0.12em;
        }

        .about-card-icon {
          color: var(--about-orange);
        }

        .about-purpose-card h3 {
          margin: 0 0 13px;
          color: #ffffff;
          font-size: 21px;
          font-weight: 550;
          letter-spacing: -0.04em;
        }

        .about-purpose-card p {
          max-width: 350px;
          margin: 0;
          color: rgba(255, 255, 255, 0.56);
          font-size: 13px;
          line-height: 1.8;
        }

        .about-card-accent {
          position: absolute;
          bottom: -1px;
          left: 28px;
          width: 34px;
          height: 2px;
          background: var(--about-orange);
          transition: width 0.35s ease;
        }

        .about-purpose-card:hover .about-card-accent {
          width: calc(100% - 56px);
        }

        /* FILOSOFIA */

        .about-philosophy {
          position: relative;
          overflow: hidden;
          padding: 128px 0 120px;
          background: var(--about-orange);
          color: var(--about-black);
        }

        .about-philosophy-symbol {
          position: absolute;
          top: 50%;
          right: 2%;
          width: clamp(230px, 34vw, 480px);
          transform: translateY(-50%);
          opacity: 0.055;
          pointer-events: none;
        }

        .about-philosophy-symbol img {
          display: block;
          width: 100%;
          height: auto;
        }

        .about-philosophy-content {
          position: relative;
          z-index: 1;
        }

        .about-philosophy-title {
          max-width: 1050px;
          margin: 38px 0 65px;
          font-size: clamp(56px, 8vw, 112px);
          line-height: 0.95;
          letter-spacing: -0.075em;
          font-weight: 650;
        }

        .about-philosophy-title span {
          color: rgba(16, 16, 16, 0.48);
        }

        .about-philosophy-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 55px;
          max-width: 900px;
        }

        .about-philosophy-item {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          padding-top: 22px;
          border-top: 1px solid rgba(16, 16, 16, 0.25);
        }

        .about-philosophy-index {
          flex-shrink: 0;
          margin-top: 4px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.08em;
        }

        .about-philosophy-item h3 {
          margin: 0 0 12px;
          font-size: 19px;
          font-weight: 650;
          letter-spacing: -0.035em;
        }

        .about-philosophy-item p {
          max-width: 330px;
          margin: 0;
          color: rgba(16, 16, 16, 0.7);
          font-size: 13px;
          line-height: 1.8;
        }

        .about-philosophy-footer {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 65px;
        }

        .about-philosophy-footer span {
          width: 32px;
          height: 2px;
          background: #101010;
        }

        .about-philosophy-footer p {
          margin: 0;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        /* VALORES */

        .about-values {
          background: #ffffff;
        }

        .about-values-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 60px;
          margin-top: 35px;
        }

        .about-values-intro {
          max-width: 365px;
          margin: 0 0 8px;
          color: #777777;
          font-size: 14px;
          line-height: 1.85;
        }

        .about-values-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-top: 70px;
        }

        .about-value-card {
          min-height: 250px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px 22px 20px;
          border: 1px solid var(--about-border);
          background: #ffffff;
          transition:
            border-color 0.3s ease,
            transform 0.3s ease,
            background 0.3s ease;
        }

        .about-value-card:hover {
          transform: translateY(-5px);
          border-color: var(--about-orange);
          background: #fffdfb;
        }

        .about-value-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .about-value-top > span {
          color: #999999;
          font-size: 10px;
          letter-spacing: 0.12em;
        }

        .about-value-icon {
          color: var(--about-orange);
        }

        .about-value-copy h3 {
          margin: 0 0 12px;
          font-size: 18px;
          line-height: 1.3;
          letter-spacing: -0.045em;
          font-weight: 600;
        }

        .about-value-copy p {
          margin: 0;
          color: #818181;
          font-size: 12px;
          line-height: 1.75;
        }

        .about-value-bottom {
          width: 100%;
          height: 1px;
          margin-top: 25px;
          background: var(--about-border);
        }

        .about-value-bottom span {
          display: block;
          width: 25px;
          height: 1px;
          background: var(--about-orange);
        }

        /* EQUIPA */

        .about-team {
          background: var(--about-black);
          color: #ffffff;
        }

        .about-team-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 55px;
          margin-top: 35px;
        }

        .about-team-intro {
          max-width: 350px;
          margin: 0 0 8px;
          color: rgba(255, 255, 255, 0.58);
          font-size: 14px;
          line-height: 1.85;
        }

        .about-team-list {
          margin-top: 75px;
          border-top: 1px solid var(--about-dark-border);
        }

        .about-member {
          display: grid;
          grid-template-columns: 0.7fr 1.3fr;
          gap: 70px;
          padding: 38px 0;
          border-bottom: 1px solid var(--about-dark-border);
        }

        .about-member-identity {
          display: flex;
          align-items: center;
          gap: 25px;
        }

        .about-avatar {
          position: relative;
          display: grid;
          place-items: center;
          width: 82px;
          height: 82px;
          flex-shrink: 0;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.17);
          border-radius: 50%;
          background: #1b1b1b;
        }

        .about-avatar img {
          position: absolute;
          width: 46px;
          height: 46px;
          object-fit: contain;
          opacity: 0.12;
        }

        .about-avatar span {
          position: relative;
          z-index: 1;
          color: #ffffff;
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.06em;
        }

        .about-member-number {
          color: rgba(255, 255, 255, 0.35);
          font-size: 10px;
          letter-spacing: 0.1em;
        }

        .about-member-info {
          max-width: 680px;
        }

        .about-member-heading {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 25px;
        }

        .about-member-heading h3 {
          margin: 0 0 9px;
          font-size: clamp(21px, 2vw, 27px);
          line-height: 1.2;
          font-weight: 550;
          letter-spacing: -0.045em;
        }

        .about-member-role {
          display: inline-block;
          color: var(--about-orange);
          font-size: 11px;
          font-weight: 550;
        }

        .about-member-arrow {
          flex-shrink: 0;
          color: rgba(255, 255, 255, 0.4);
          transition:
            color 0.3s ease,
            transform 0.3s ease;
        }

        .about-member:hover .about-member-arrow {
          color: var(--about-orange);
          transform: translate(4px, -4px);
        }

        .about-member-info > p {
          max-width: 600px;
          margin: 22px 0 0;
          color: rgba(255, 255, 255, 0.56);
          font-size: 13px;
          line-height: 1.9;
        }

        /* ASSINATURA FINAL */

        .about-signature {
          padding: 150px 0 160px;
          background: #ffffff;
          text-align: center;
        }

        .about-signature-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .about-signature-title {
          margin-top: 42px;
          font-size: clamp(60px, 9vw, 126px);
        }

        .about-signature-description {
          max-width: 610px;
          margin: 35px auto 0;
          color: #777777;
          font-size: 15px;
          line-height: 1.9;
        }

        .about-cta-button {
          display: inline-flex;
          align-items: center;
          gap: 25px;
          margin-top: 42px;
          padding: 7px 7px 7px 24px;
          border: 1px solid #101010;
          border-radius: 100px;
          background: #101010;
          color: #ffffff;
          font-family: inherit;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition:
            background 0.3s ease,
            border-color 0.3s ease,
            transform 0.3s ease;
        }

        .about-cta-button:hover {
          transform: translateY(-3px);
          border-color: var(--about-orange);
          background: var(--about-orange);
          color: #101010;
        }

        .about-cta-icon {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: var(--about-orange);
          color: #101010;
          transition:
            transform 0.3s ease,
            background 0.3s ease;
        }

        .about-cta-button:hover .about-cta-icon {
          transform: rotate(-45deg);
          background: #ffffff;
        }

        /* RESPONSIVIDADE */

        @media (max-width: 1000px) {
          .about-container {
            width: min(100% - 64px, 900px);
          }

          .about-section {
            padding: 105px 0;
          }

          .about-story-grid {
            grid-template-columns: 1fr 0.9fr;
            gap: 55px;
          }

          .about-purpose-card {
            padding: 24px 21px 28px;
          }

          .about-purpose-card h3 {
            font-size: 19px;
          }

          .about-values-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .about-value-card {
            min-height: 220px;
          }

          .about-member {
            gap: 40px;
          }
        }

        @media (max-width: 700px) {
          .about-container {
            width: calc(100% - 40px);
          }

          .about-section {
            padding: 82px 0;
          }

          .about-eyebrow {
            font-size: 9px;
            letter-spacing: 0.14em;
          }

          .about-display {
            font-size: clamp(51px, 13vw, 82px);
            line-height: 0.98;
            letter-spacing: -0.075em;
          }

          .about-heading {
            font-size: clamp(39px, 10vw, 58px);
            line-height: 1.04;
          }

          /* HERO */

          .about-hero {
            min-height: 760px;
            min-height: 88svh;
            padding: 150px 0 75px;
          }

          .about-hero-symbol {
            width: 85vw;
            max-width: 420px;
            top: 9%;
            right: -20%;
            opacity: 0.09 !important;
          }

          .about-hero-title {
            margin-top: 34px;
            font-size: clamp(52px, 12.5vw, 82px);
          }

          .about-hero-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 32px;
            margin-top: 42px;
          }

          .about-hero-description {
            max-width: 470px;
            font-size: 14px;
            line-height: 1.8;
          }

          .about-hero-location {
            font-size: 8px;
          }

          .about-hero-index {
            right: 20px;
            bottom: 24px;
          }

          /* HISTÓRIA */

          .about-story-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .about-story .about-heading {
            margin-top: 28px;
          }

          .about-story-copy {
            padding-top: 0;
          }

          .about-intro {
            font-size: 18px;
          }

          .about-body {
            font-size: 13px;
          }

          .about-story-signature {
            margin-top: 30px;
          }

          /* PROPÓSITO */

          .about-purpose-heading,
          .about-values-heading,
          .about-team-heading {
            flex-direction: column;
            align-items: flex-start;
            gap: 23px;
            margin-top: 28px;
          }

          .about-purpose-intro,
          .about-values-intro,
          .about-team-intro {
            max-width: 440px;
            font-size: 13px;
          }

          .about-purpose-grid {
            grid-template-columns: 1fr;
            gap: 11px;
            margin-top: 42px;
          }

          .about-purpose-card {
            min-height: 220px;
            padding: 23px;
            gap: 35px;
          }

          .about-purpose-card h3 {
            font-size: 20px;
          }

          .about-purpose-card p {
            font-size: 12px;
          }

          .about-card-accent {
            left: 23px;
          }

          /* FILOSOFIA */

          .about-philosophy {
            padding: 85px 0;
          }

          .about-philosophy-symbol {
            top: auto;
            right: -20%;
            bottom: -8%;
            width: 65vw;
            transform: none;
          }

          .about-philosophy-title {
            margin: 30px 0 45px;
            font-size: clamp(48px, 11.5vw, 75px);
          }

          .about-philosophy-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .about-philosophy-item {
            gap: 15px;
          }

          .about-philosophy-item h3 {
            font-size: 17px;
          }

          .about-philosophy-item p {
            font-size: 12px;
          }

          .about-philosophy-footer {
            align-items: flex-start;
            margin-top: 40px;
          }

          .about-philosophy-footer p {
            max-width: 260px;
            font-size: 10px;
            line-height: 1.6;
          }

          /* VALORES */

          .about-values-grid {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-top: 42px;
          }

          .about-value-card {
            min-height: 205px;
            padding: 18px 15px 15px;
          }

          .about-value-copy h3 {
            font-size: 15px;
          }

          .about-value-copy p {
            font-size: 11px;
          }

          .about-value-icon {
            width: 21px;
            height: 21px;
          }

          /* EQUIPA */

          .about-team-list {
            margin-top: 45px;
          }

          .about-member {
            grid-template-columns: 1fr;
            gap: 23px;
            padding: 28px 0;
          }

          .about-member-identity {
            justify-content: space-between;
          }

          .about-avatar {
            width: 65px;
            height: 65px;
          }

          .about-avatar span {
            font-size: 17px;
          }

          .about-member-heading h3 {
            font-size: 21px;
          }

          .about-member-info > p {
            margin-top: 17px;
            font-size: 12px;
          }

          /* ASSINATURA */

          .about-signature {
            padding: 100px 0 110px;
          }

          .about-signature-title {
            margin-top: 32px;
            font-size: clamp(52px, 12vw, 78px);
          }

          .about-signature-description {
            margin-top: 26px;
            font-size: 13px;
            line-height: 1.85;
          }

          .about-cta-button {
            gap: 18px;
            margin-top: 32px;
            padding-left: 19px;
            font-size: 11px;
          }

          .about-cta-icon {
            width: 35px;
            height: 35px;
          }
        }

        @media (max-width: 380px) {
          .about-container {
            width: calc(100% - 32px);
          }

          .about-hero-title {
            font-size: 48px;
          }

          .about-values-grid {
            grid-template-columns: 1fr;
          }

          .about-value-card {
            min-height: 185px;
          }

          .about-signature-title {
            font-size: 48px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-page *,
          .about-page *::before,
          .about-page *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>
    </div>
  );
}
