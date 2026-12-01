
/* SITY Creative Agency — Insights
   Articles are published progressively; until then cards are marked "Em breve".
*/

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import {
  A,
  Booking,
  Footer,
  Header,
  QuickContact,
  Reveal,
  ease,
} from "@/components/sity";

const cats = [
  "Todos",
  "Branding",
  "Marketing",
  "Redes Sociais",
  "Criatividade",
  "Cultura",
  "Comunicação",
];

const articles = [
  {
    no: "01",
    cat: "Marketing",
    title:
      "A sua marca não precisa de mais conteúdos. Precisa de um melhor posicionamento.",
    image: "/1.png",
  },
  {
    no: "02",
    cat: "Branding",
    title: "A diferença entre ter um logótipo e ter uma marca.",
    image: "/2.png",
  },
  {
    no: "03",
    cat: "Redes Sociais",
    title: "Porque é que as empresas ainda subestimam as redes sociais?",
    image: "/3.png",
  },
  {
    no: "04",
    cat: "Comunicação",
    title: "Ser corporativo não significa ser aborrecido.",
    image: "/4.png",
  },
  {
    no: "05",
    cat: "Branding",
    title: "Quando deve uma empresa renovar a sua identidade visual?",
    image: "/5.png",
  },
];

export default function Insights() {
  const [book, setBook] = useState(false);
  const [cat, setCat] = useState("Todos");

  const list =
    cat === "Todos" ? articles : articles.filter((a) => a.cat === cat);

  return (
    <div className="sity insights-page">
      <style>{`
        /* =========================================
           SITY INSIGHTS — PAGE STYLES
        ========================================= */

        .insights-page {
          --ins-orange: #fc6020;
          --ins-orange-deep: #e85002;
          --ins-white: #f9f9f9;
          --ins-muted: #a2a2a2;
          --ins-line: rgba(255,255,255,.12);
          background: #090909;
          color: var(--ins-white);
          overflow: hidden;
        }

        /* HERO */

        .insights-page .insights-hero {
          position: relative;
          isolation: isolate;
          min-height: 610px;
          display: flex;
          align-items: center;
          padding: 150px 0 110px;
          overflow: hidden;
          background:
            radial-gradient(
              ellipse at 82% 38%,
              rgba(232,80,2,.15) 0%,
              rgba(232,80,2,.045) 28%,
              transparent 58%
            ),
            linear-gradient(115deg, #090909 0%, #101010 58%, #0c0c0c 100%);
        }

        .insights-page .insights-hero::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 540px;
          height: 540px;
          right: -170px;
          top: 50%;
          transform: translateY(-50%);
          border: 1px solid rgba(252,96,32,.13);
          border-radius: 50%;
          box-shadow:
            0 0 0 65px rgba(252,96,32,.025),
            0 0 0 130px rgba(252,96,32,.018);
          pointer-events: none;
        }

        .insights-page .insights-hero::after {
          content: "";
          position: absolute;
          z-index: -1;
          width: 320px;
          height: 320px;
          right: -60px;
          top: 50%;
          transform: translateY(-50%);
          border: 1px solid rgba(252,96,32,.1);
          border-radius: 50%;
          pointer-events: none;
        }

        .insights-page .insights-hero .wrap {
          position: relative;
          z-index: 2;
        }

        .insights-page .insights-hero-content {
          max-width: 900px;
        }

        .insights-page .insights-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          margin-bottom: 30px;
          color: var(--ins-orange);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .2em;
          text-transform: uppercase;
        }

        .insights-page .insights-eyebrow::before {
          content: "";
          width: 28px;
          height: 1px;
          background: var(--ins-orange);
        }

        .insights-page .insights-hero h1 {
          max-width: 880px;
          margin: 0;
          font-size: clamp(54px, 7.4vw, 100px);
          line-height: .99;
          letter-spacing: -.065em;
          font-weight: 600;
          color: #fff;
        }

        .insights-page .insights-hero h1 span {
          color: var(--ins-orange);
          background: linear-gradient(
            105deg,
            #fc6020 10%,
            #ff925e 55%,
            #e85002 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .insights-page .insights-hero-description {
          max-width: 610px;
          margin: 30px 0 0;
          color: rgba(255,255,255,.64);
          font-size: 16px;
          line-height: 1.85;
        }

        .insights-page .insights-hero-bottom {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 42px;
          color: rgba(255,255,255,.48);
          font-size: 11px;
          letter-spacing: .12em;
          text-transform: uppercase;
        }

        .insights-page .insights-hero-bottom svg {
          color: var(--ins-orange);
        }

        .insights-page .insights-hero-symbol {
          position: absolute;
          width: min(34vw, 420px);
          height: auto;
          right: 7%;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
        }

        /* ARTICLE SECTION */

        .insights-page .insights-section {
          position: relative;
          padding: 70px 0 125px;
          background: #090909;
        }

        .insights-page .insights-section::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,.13),
            transparent
          );
        }

        .insights-page .insights-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 30px;
          margin-bottom: 42px;
        }

        .insights-page .insights-section-kicker {
          display: block;
          margin-bottom: 13px;
          color: var(--ins-orange);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .2em;
          text-transform: uppercase;
        }

        .insights-page .insights-section-heading h2 {
          margin: 0;
          color: #fff;
          font-size: clamp(30px, 4vw, 46px);
          line-height: 1.08;
          letter-spacing: -.045em;
          font-weight: 500;
        }

        .insights-page .insights-section-heading p {
          max-width: 310px;
          margin: 0 0 4px;
          color: rgba(255,255,255,.48);
          font-size: 13px;
          line-height: 1.7;
          text-align: right;
        }

        /* FILTERS */

        .insights-page .insights-filters {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 9px;
          padding: 19px 0 30px;
          margin-bottom: 12px;
          border-top: 1px solid var(--ins-line);
          border-bottom: 1px solid var(--ins-line);
        }

        .insights-page .insights-filter-label {
          margin-right: 12px;
          color: rgba(255,255,255,.38);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .15em;
          text-transform: uppercase;
        }

        .insights-page .insights-filter {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 36px;
          padding: 0 15px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 999px;
          background: transparent;
          color: rgba(255,255,255,.62);
          font: inherit;
          font-size: 11px;
          cursor: pointer;
          transition:
            color .25s ease,
            background .25s ease,
            border-color .25s ease,
            transform .25s ease;
        }

        .insights-page .insights-filter:hover {
          border-color: rgba(252,96,32,.65);
          color: #fff;
          transform: translateY(-2px);
        }

        .insights-page .insights-filter.active {
          border-color: var(--ins-orange);
          background: var(--ins-orange);
          color: #fff;
        }

        /* ARTICLE GRID */

        .insights-page .insights-articles {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          margin-top: 25px;
        }

        .insights-page .insights-article {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          min-height: 430px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.11);
          border-radius: 16px;
          background: #111;
          transition:
            border-color .35s ease,
            background .35s ease,
            transform .35s ease,
            box-shadow .35s ease;
        }

        .insights-page .insights-article:hover {
          transform: translateY(-5px);
          border-color: rgba(252,96,32,.48);
          box-shadow: 0 18px 55px rgba(0,0,0,.28);
        }

        /* IMAGE AREA */

        .insights-page .insights-article-image {
          position: relative;
          width: 100%;
          height: 225px;
          flex-shrink: 0;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 75% 25%,
              rgba(252,96,32,.2),
              transparent 55%
            ),
            linear-gradient(135deg, #242424, #111);
        }

        .insights-page .insights-article-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform .7s cubic-bezier(.2,.7,.2,1);
        }

        .insights-page .insights-article:hover .insights-article-image img {
          transform: scale(1.055);
        }

        .insights-page .insights-article-image::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0,0,0,.03) 35%,
            rgba(0,0,0,.48) 100%
          );
          pointer-events: none;
        }

        .insights-page .insights-image-placeholder {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,.2);
        }

        .insights-page .insights-image-placeholder img {
          width: 48px;
          height: 48px;
          object-fit: contain;
          opacity: .35;
        }

        .insights-page .insights-article-image .insights-article-category {
          position: absolute;
          z-index: 2;
          left: 19px;
          bottom: 17px;
          display: inline-flex;
          align-items: center;
          min-height: 27px;
          padding: 0 11px;
          border: 1px solid rgba(255,255,255,.22);
          border-radius: 999px;
          background: rgba(10,10,10,.55);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: #fff;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        /* CARD CONTENT */

        .insights-page .insights-article-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex: 1;
          flex-direction: column;
          justify-content: space-between;
          padding: 22px 25px 21px;
        }

        .insights-page .insights-article-number {
          color: rgba(255,255,255,.35);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: .12em;
          font-variant-numeric: tabular-nums;
        }

        .insights-page .insights-article h3 {
          max-width: 570px;
          margin: 16px 0 27px;
          color: rgba(255,255,255,.92);
          font-size: clamp(21px, 2.2vw, 27px);
          line-height: 1.3;
          font-weight: 500;
          letter-spacing: -.035em;
          transition: color .3s ease;
        }

        .insights-page .insights-article:hover h3 {
          color: #fff;
        }

        .insights-page .insights-article-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding-top: 15px;
          border-top: 1px solid rgba(255,255,255,.09);
        }

        .insights-page .insights-article-status {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: rgba(255,255,255,.42);
          font-size: 10px;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .insights-page .insights-article-status svg {
          color: var(--ins-orange);
        }

        .insights-page .insights-article-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 35px;
          height: 35px;
          flex-shrink: 0;
          border: 1px solid rgba(255,255,255,.16);
          border-radius: 50%;
          color: rgba(255,255,255,.6);
          transition: all .3s ease;
        }

        .insights-page .insights-article:hover .insights-article-arrow {
          border-color: var(--ins-orange);
          background: var(--ins-orange);
          color: #fff;
          transform: rotate(45deg);
        }

        /* EMPTY STATE */

        .insights-page .insights-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 260px;
          margin-top: 25px;
          padding: 35px;
          border: 1px dashed rgba(255,255,255,.15);
          border-radius: 16px;
          text-align: center;
        }

        .insights-page .insights-empty-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          margin-bottom: 18px;
          border: 1px solid rgba(252,96,32,.35);
          border-radius: 50%;
          color: var(--ins-orange);
        }

        .insights-page .insights-empty h3 {
          margin: 0 0 8px;
          color: #fff;
          font-size: 20px;
          font-weight: 500;
        }

        .insights-page .insights-empty p {
          max-width: 380px;
          margin: 0;
          color: rgba(255,255,255,.48);
          font-size: 13px;
          line-height: 1.7;
        }

        /* BOTTOM NOTE */

        .insights-page .insights-note {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          margin-top: 48px;
          padding-top: 22px;
          border-top: 1px solid var(--ins-line);
        }

        .insights-page .insights-note p {
          margin: 0;
          color: rgba(255,255,255,.4);
          font-size: 11px;
          line-height: 1.7;
        }

        .insights-page .insights-note span {
          color: var(--ins-orange);
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {
          .insights-page .insights-hero {
            min-height: 550px;
          }

          .insights-page .insights-hero-symbol {
            width: 330px;
            right: -70px;
          }

          .insights-page .insights-articles {
            gap: 14px;
          }

          .insights-page .insights-article {
            min-height: 410px;
          }

          .insights-page .insights-article-image {
            height: 190px;
          }

          .insights-page .insights-article-content {
            padding: 20px;
          }

          .insights-page .insights-article h3 {
            font-size: 23px;
          }
        }

        @media (max-width: 640px) {
          .insights-page .insights-hero {
            min-height: auto;
            padding: 130px 0 85px;
          }

          .insights-page .insights-hero::before {
            width: 330px;
            height: 330px;
            right: -190px;
          }

          .insights-page .insights-hero::after {
            width: 220px;
            height: 220px;
            right: -135px;
          }

          .insights-page .insights-hero-symbol {
            width: 240px;
            right: -95px;
            top: 30%;
          }

          .insights-page .insights-eyebrow {
            margin-bottom: 23px;
            font-size: 10px;
          }

          .insights-page .insights-hero h1 {
            font-size: clamp(48px, 13vw, 68px);
            line-height: 1.02;
          }

          .insights-page .insights-hero-description {
            margin-top: 23px;
            font-size: 14px;
            line-height: 1.8;
          }

          .insights-page .insights-hero-bottom {
            margin-top: 30px;
            font-size: 9px;
          }

          .insights-page .insights-section {
            padding: 55px 0 85px;
          }

          .insights-page .insights-section-heading {
            display: block;
            margin-bottom: 28px;
          }

          .insights-page .insights-section-heading h2 {
            font-size: 34px;
          }

          .insights-page .insights-section-heading p {
            margin-top: 14px;
            max-width: 360px;
            text-align: left;
          }

          .insights-page .insights-filters {
            gap: 7px;
            padding: 17px 0 22px;
          }

          .insights-page .insights-filter-label {
            width: 100%;
            margin: 0 0 5px;
          }

          .insights-page .insights-filter {
            min-height: 34px;
            padding: 0 12px;
            font-size: 10px;
          }

          .insights-page .insights-articles {
            grid-template-columns: 1fr;
            gap: 15px;
            margin-top: 20px;
          }

          .insights-page .insights-article {
            min-height: 0;
            border-radius: 14px;
          }

          .insights-page .insights-article-image {
            height: 210px;
          }

          .insights-page .insights-article-content {
            padding: 20px 20px 18px;
          }

          .insights-page .insights-article h3 {
            margin: 15px 0 24px;
            font-size: 24px;
          }

          .insights-page .insights-note {
            align-items: flex-start;
            flex-direction: column;
            gap: 8px;
            margin-top: 35px;
          }

          .insights-page .insights-empty {
            min-height: 220px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .insights-page *,
          .insights-page *::before,
          .insights-page *::after {
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>

      <Header onBook={() => setBook(true)} />

      <main>
        {/* HERO */}
        <section className="insights-hero">
          <img
            className="insights-hero-symbol"
            src="/sity/logos/SITY_Symbol_White@3x.png"
            alt=""
          />

          <div className="wrap">
            <div className="insights-hero-content">
              <motion.div
                className="insights-eyebrow"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease }}
              >
                Sity Insights
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease }}
              >
                Ideias que vão além{" "}
                <span>da criatividade.</span>
              </motion.h1>

              <motion.p
                className="insights-hero-description"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease }}
              >
                Partilhamos perspectivas, tendências e conhecimentos sobre
                marcas, comunicação, marketing, criatividade e cultura digital.
                Um espaço para pensar, aprender e descobrir novas formas de
                construir negócios relevantes.
              </motion.p>

              <motion.div
                className="insights-hero-bottom"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.45 }}
              >
                <Sparkles size={15} strokeWidth={1.6} />
                <span>Conhecimento. Perspectiva. Relevância.</span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ARTICLES */}
        <section className="insights-section">
          <div className="wrap">
            <Reveal>
              <div className="insights-section-heading">
                <div>
                  <span className="insights-section-kicker">
                    Explorar ideias
                  </span>
                  <h2>
                    Pensamento que
                    <br />
                    gera movimento
                    <span style={{ color: "#FC6020" }}>.</span>
                  </h2>
                </div>

                <p>
                  Reflexões e perspectivas para marcas que querem pensar
                  diferente e comunicar melhor.
                </p>
              </div>
            </Reveal>

            {/* CATEGORY FILTERS */}
            <div
              className="insights-filters"
              role="tablist"
              aria-label="Filtrar artigos por categoria"
            >
              <span className="insights-filter-label">Categorias</span>

              {cats.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={cat === c}
                  className={`insights-filter ${cat === c ? "active" : ""}`}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* ARTICLE GRID */}
            <AnimatePresence mode="wait">
              {list.length ? (
                <motion.div
                  key={cat}
                  className="insights-articles"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {list.map((a, i) => (
                    <Reveal key={a.no} delay={(i % 2) * 0.07}>
                      <article className="insights-article">
                        {/* ARTICLE IMAGE */}
                        <div className="insights-article-image">
                          {a.image ? (
                            <img
                              src={a.image}
                              alt={a.title}
                              loading="lazy"
                            />
                          ) : (
                            <div className="insights-image-placeholder">
                              <img src={A.symbol} alt="" />
                            </div>
                          )}

                          <span className="insights-article-category">
                            {a.cat}
                          </span>
                        </div>

                        {/* ARTICLE DETAILS */}
                        <div className="insights-article-content">
                          <div>
                            <span className="insights-article-number">
                              N.º {a.no}
                            </span>

                            <h3>{a.title}</h3>
                          </div>

                          <div className="insights-article-bottom">
                            <span className="insights-article-status">
                              <Clock size={14} strokeWidth={1.7} />
                              Em breve
                            </span>

                            <span
                              className="insights-article-arrow"
                              aria-hidden="true"
                            >
                              <ArrowUpRight size={17} />
                            </span>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  className="insights-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <span className="insights-empty-icon">
                    <Clock size={20} />
                  </span>
                  <h3>Novas ideias a caminho.</h3>
                  <p>
                    Ainda não temos artigos nesta categoria. Estamos a preparar
                    novos conteúdos para partilhar consigo.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="insights-note">
              <p>Novos artigos serão publicados progressivamente.</p>
              <p>
                <span>SITY</span> — Corporate But Social.
              </p>
            </div>
          </div>
        </section>

        {/* <QuickContact /> */}
      </main>

      <Footer />

      <AnimatePresence>
        {book && <Booking onClose={() => setBook(false)} />}
      </AnimatePresence>
    </div>
  );
}
