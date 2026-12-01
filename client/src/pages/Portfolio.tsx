
/* client/src/pages/Portfolio.tsx — SITY Creative Agency */

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  X,
  Sparkles,
  Layers3,
  MoveRight,
} from "lucide-react";

import {
  A,
  Header,
  Footer,
  Booking,
  QuickContact,
  categories,
  projects,
  type Project,
  ease,
} from "@/components/sity";

/* =========================================
   PROJECT CARD
========================================= */

function ProjectCard({
  p,
  index,
  onOpen,
}: {
  p: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.article
      className="portfolio-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 4) * 0.05,
        ease,
      }}
    >
      <button
        type="button"
        className="portfolio-card-button"
        onClick={onOpen}
        aria-label={`Ver projecto ${p.title}`}
      >
        <div className={`portfolio-card-cover tone-${p.tone}`}>
          <div className="portfolio-cover-glow" />

          <img
            className="portfolio-cover-symbol"
            src={A.symbolWhite}
            alt=""
            aria-hidden="true"
          />

          <span className="portfolio-card-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="portfolio-card-logo">
            <img
              src={p.logo}
              alt={p.client}
              loading="lazy"
            />
          </div>

          <span className="portfolio-card-open">
            <ArrowUpRight size={21} strokeWidth={1.7} />
          </span>

          <span className="portfolio-cover-caption">
            Ver projecto
          </span>
        </div>

        <div className="portfolio-card-info">
          <div className="portfolio-card-heading">
            <span className="portfolio-card-category">{p.cat}</span>
            <span className="portfolio-card-year">{p.year}</span>
          </div>

          <h3>{p.title}</h3>
          <p>{p.summary}</p>

          <div className="portfolio-card-footer">
            <span>Explorar projecto</span>
            <ArrowUpRight size={16} />
          </div>
        </div>
      </button>
    </motion.article>
  );
}

/* =========================================
   CASE STUDY MODAL
========================================= */

function CaseModal({
  p,
  onClose,
  onBook,
}: {
  p: Project;
  onClose: () => void;
  onBook: () => void;
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const rows: [string, string][] = [
    ["O desafio", p.challenge],
    ["A estratégia", p.strategy],
    ["A execução", p.execution],
    ["Resultados", p.results],
  ];

  return (
    <motion.div
      className="portfolio-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Projecto ${p.title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="portfolio-modal"
        onClick={(event) => event.stopPropagation()}
        initial={{ opacity: 0, y: 35, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.4, ease }}
      >
        <button
          type="button"
          className="portfolio-modal-close"
          onClick={onClose}
          aria-label="Fechar projecto"
        >
          <X size={20} />
        </button>

        <div className={`portfolio-modal-cover tone-${p.tone}`}>
          <div className="portfolio-cover-glow" />

          <img
            className="portfolio-cover-symbol"
            src={A.symbolWhite}
            alt=""
            aria-hidden="true"
          />

          <div className="portfolio-modal-logo">
            <img src={p.logo} alt={p.client} />
          </div>

          <span className="portfolio-modal-cover-label">
            SITY · PROJECT CASE
          </span>
        </div>

        <div className="portfolio-modal-content">
          <div className="portfolio-modal-meta">
            <span>{p.cat}</span>
            <span className="portfolio-meta-dot" />
            <span>{p.year}</span>
          </div>

          <h2>{p.title}</h2>
          <p className="portfolio-modal-summary">{p.summary}</p>

          <div className="portfolio-case-divider" />

          <div className="portfolio-case-details">
            {rows.map(([heading, content], index) => (
              <div className="portfolio-case-row" key={heading}>
                <div className="portfolio-case-row-heading">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{heading}</h3>
                </div>

                <p>{content}</p>
              </div>
            ))}
          </div>

          <div className="portfolio-modal-cta">
            <div>
              <span>Tem um projecto em mente?</span>
              <p>Vamos transformar a sua ideia em algo relevante.</p>
            </div>

            <button
              type="button"
              className="portfolio-cta-button"
              onClick={() => {
                onClose();
                onBook();
              }}
            >
              Iniciar um projecto
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* =========================================
   PORTFOLIO PAGE
========================================= */

export default function Portfolio() {
  const [cat, setCat] = useState("Todos");
  const [sel, setSel] = useState<Project | null>(null);
  const [book, setBook] = useState(false);

  const list = useMemo(
    () =>
      cat === "Todos"
        ? projects
        : projects.filter((project) => project.cat === cat),
    [cat],
  );

  /*
   * Split projects into two lanes.
   * First lane moves left to right.
   * Second lane moves right to left.
   */
  const firstRow = list.filter((_, index) => index % 2 === 0);
  const secondRow = list.filter((_, index) => index % 2 !== 0);

  /*
   * If a category only has one project, use it in both
   * lanes so the layout remains visually balanced.
   */
  const rowTwo = secondRow.length ? secondRow : list;

  const renderLane = (
    laneProjects: Project[],
    direction: "forward" | "reverse",
    laneId: string,
  ) => {
    if (!laneProjects.length) return null;

    return (
      <div className={`portfolio-lane portfolio-lane-${direction}`}>
        <div className="portfolio-lane-track">
          {[0, 1].map((copy) => (
            <div
              className="portfolio-lane-group"
              key={`${laneId}-${copy}`}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {laneProjects.map((project, index) => (
                <ProjectCard
                  key={`${laneId}-${copy}-${project.title}`}
                  p={project}
                  index={index}
                  onOpen={() => setSel(project)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="sity portfolio-page">
      <style>{`
        /* =========================================
           SITY PORTFOLIO — DESIGN SYSTEM
        ========================================= */

        .portfolio-page {
          --portfolio-orange: #fc6020;
          --portfolio-orange-dark: #e85002;
          --portfolio-white: #f9f9f9;
          --portfolio-muted: rgba(255,255,255,.55);
          --portfolio-line: rgba(255,255,255,.12);
          background: #090909;
          color: var(--portfolio-white);
          overflow: hidden;
        }

        .portfolio-page button {
          font-family: inherit;
        }

        /* HERO */

        .portfolio-page .portfolio-hero {
          position: relative;
          isolation: isolate;
          min-height: 590px;
          display: flex;
          align-items: center;
          padding: 150px 0 105px;
          overflow: hidden;
          background:
            radial-gradient(
              ellipse at 85% 40%,
              rgba(232,80,2,.16),
              transparent 48%
            ),
            linear-gradient(115deg, #090909 0%, #111 58%, #0b0b0b 100%);
        }

        .portfolio-page .portfolio-hero::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 530px;
          height: 530px;
          right: -190px;
          top: 50%;
          transform: translateY(-50%);
          border: 1px solid rgba(252,96,32,.14);
          border-radius: 50%;
          box-shadow:
            0 0 0 65px rgba(252,96,32,.025),
            0 0 0 130px rgba(252,96,32,.018);
        }

        .portfolio-page .portfolio-hero-symbol {
          position: absolute;
          z-index: -1;
          width: min(34vw, 410px);
          height: auto;
          right: 7%;
          top: 50%;
          transform: translateY(-50%);
          
          pointer-events: none;
        }

        .portfolio-page .portfolio-hero-content {
          position: relative;
          z-index: 1;
          max-width: 920px;
        }

        .portfolio-page .portfolio-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          margin-bottom: 28px;
          color: var(--portfolio-orange);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .2em;
          text-transform: uppercase;
        }

        .portfolio-page .portfolio-eyebrow::before {
          content: "";
          width: 27px;
          height: 1px;
          background: var(--portfolio-orange);
        }

        .portfolio-page .portfolio-hero h1 {
          max-width: 850px;
          margin: 0;
          color: #fff;
          font-size: clamp(55px, 7.3vw, 98px);
          line-height: .99;
          font-weight: 600;
          letter-spacing: -.065em;
        }

        .portfolio-page .portfolio-hero h1 span {
          background: linear-gradient(
            105deg,
            #fc6020 5%,
            #ff986c 52%,
            #e85002 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .portfolio-page .portfolio-hero-description {
          max-width: 570px;
          margin: 27px 0 0;
          color: rgba(255,255,255,.61);
          font-size: 15px;
          line-height: 1.85;
        }

        .portfolio-page .portfolio-hero-bottom {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 38px;
          color: rgba(255,255,255,.45);
          font-size: 10px;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .portfolio-page .portfolio-hero-bottom svg {
          color: var(--portfolio-orange);
        }

        /* WORK SECTION */

        .portfolio-page .portfolio-work {
          position: relative;
          padding: 75px 0 120px;
          background: #090909;
        }

        .portfolio-page .portfolio-work::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,.14),
            transparent
          );
        }

        .portfolio-page .portfolio-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 30px;
          margin-bottom: 38px;
        }

        .portfolio-page .portfolio-section-kicker {
          display: block;
          margin-bottom: 13px;
          color: var(--portfolio-orange);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .2em;
          text-transform: uppercase;
        }

        .portfolio-page .portfolio-section-heading h2 {
          margin: 0;
          color: #fff;
          font-size: clamp(32px, 4vw, 48px);
          line-height: 1.08;
          letter-spacing: -.05em;
          font-weight: 500;
        }

        .portfolio-page .portfolio-section-heading p {
          max-width: 330px;
          margin: 0 0 4px;
          color: rgba(255,255,255,.48);
          font-size: 13px;
          line-height: 1.75;
          text-align: right;
        }

        /* PROJECT COUNT */

        .portfolio-page .portfolio-count {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 20px;
          color: rgba(255,255,255,.43);
          font-size: 11px;
        }

        .portfolio-page .portfolio-count strong {
          color: var(--portfolio-orange);
          font-size: 14px;
          font-weight: 600;
        }

        /* FILTERS */

        .portfolio-page .portfolio-filters {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 9px;
          padding: 20px 0 28px;
          margin-bottom: 35px;
          border-top: 1px solid var(--portfolio-line);
          border-bottom: 1px solid var(--portfolio-line);
        }

        .portfolio-page .portfolio-filter-label {
          margin-right: 10px;
          color: rgba(255,255,255,.38);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .14em;
          text-transform: uppercase;
        }

        .portfolio-page .portfolio-filter {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 37px;
          padding: 0 16px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 999px;
          background: transparent;
          color: rgba(255,255,255,.65);
          font-size: 11px;
          cursor: pointer;
          transition: all .25s ease;
        }

        .portfolio-page .portfolio-filter:hover {
          border-color: rgba(252,96,32,.6);
          color: #fff;
          transform: translateY(-2px);
        }

        .portfolio-page .portfolio-filter.active {
          border-color: var(--portfolio-orange);
          background: var(--portfolio-orange);
          color: #fff;
        }

        /* CAROUSEL INTRO */

        .portfolio-page .portfolio-lanes-intro {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 22px;
        }

        .portfolio-page .portfolio-lanes-intro span {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: rgba(255,255,255,.42);
          font-size: 10px;
          letter-spacing: .12em;
          text-transform: uppercase;
        }

        .portfolio-page .portfolio-lanes-intro svg {
          color: var(--portfolio-orange);
        }

        .portfolio-page .portfolio-lanes-hint {
          color: rgba(255,255,255,.3) !important;
          letter-spacing: .06em !important;
          text-transform: none !important;
        }

        /* MARQUEE LANES */

        .portfolio-page .portfolio-lanes {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 100%;
        }

        .portfolio-page .portfolio-lane {
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: 3px 0 10px;
          -webkit-mask-image: linear-gradient(
            90deg,
            transparent,
            #000 3%,
            #000 97%,
            transparent
          );
          mask-image: linear-gradient(
            90deg,
            transparent,
            #000 3%,
            #000 97%,
            transparent
          );
        }

        .portfolio-page .portfolio-lane-track {
          display: flex;
          width: max-content;
          will-change: transform;
        }

        .portfolio-page .portfolio-lane-group {
          display: flex;
          flex: 0 0 auto;
          align-items: stretch;
          gap: 20px;
          padding-right: 20px;
        }

        .portfolio-page .portfolio-lane-forward .portfolio-lane-track {
          animation: portfolio-flow-forward 55s linear infinite;
        }

        .portfolio-page .portfolio-lane-reverse .portfolio-lane-track {
          animation: portfolio-flow-reverse 55s linear infinite;
        }

        .portfolio-page .portfolio-lanes:hover .portfolio-lane-track,
        .portfolio-page .portfolio-lane:focus-within .portfolio-lane-track {
          animation-play-state: paused;
        }

        @keyframes portfolio-flow-forward {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        @keyframes portfolio-flow-reverse {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        /* PROJECT CARD */

        .portfolio-page .portfolio-card {
          flex: 0 0 355px;
          width: 355px;
          min-width: 0;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.11);
          border-radius: 17px;
          background: #111;
          transition:
            border-color .3s ease,
            transform .3s ease,
            box-shadow .3s ease;
        }

        .portfolio-page .portfolio-card:hover {
          transform: translateY(-5px);
          border-color: rgba(252,96,32,.48);
          box-shadow: 0 18px 50px rgba(0,0,0,.3);
        }

        .portfolio-page .portfolio-card-button {
          display: flex;
          width: 100%;
          height: 100%;
          flex-direction: column;
          padding: 0;
          border: 0;
          background: transparent;
          color: inherit;
          text-align: left;
          cursor: pointer;
        }

        .portfolio-page .portfolio-card-button:focus-visible {
          outline: 2px solid var(--portfolio-orange);
          outline-offset: -3px;
          border-radius: 17px;
        }

        /* COVER */

        .portfolio-page .portfolio-card-cover {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 220px;
          flex-shrink: 0;
          overflow: hidden;
          isolation: isolate;
          background:
            radial-gradient(
              circle at 75% 20%,
              rgba(252,96,32,.35),
              transparent 48%
            ),
            linear-gradient(135deg, #292929, #101010);
        }

        .portfolio-page .portfolio-card-cover::after,
        .portfolio-page .portfolio-modal-cover::after {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;
          background: linear-gradient(
            145deg,
            rgba(255,255,255,.04),
            transparent 50%,
            rgba(0,0,0,.24)
          );
        }

        .portfolio-page .portfolio-card-cover.tone-orange,
        .portfolio-page .portfolio-modal-cover.tone-orange {
          background:
            radial-gradient(circle at 75% 25%, rgba(255,255,255,.2), transparent 45%),
            linear-gradient(135deg, #fc6020, #a93400);
        }

        .portfolio-page .portfolio-card-cover.tone-dark,
        .portfolio-page .portfolio-modal-cover.tone-dark {
          background:
            radial-gradient(circle at 75% 25%, rgba(252,96,32,.22), transparent 45%),
            linear-gradient(135deg, #252525, #080808);
        }

        .portfolio-page .portfolio-card-cover.tone-blue,
        .portfolio-page .portfolio-modal-cover.tone-blue {
          background:
            radial-gradient(circle at 75% 25%, rgba(255,255,255,.18), transparent 45%),
            linear-gradient(135deg, #25465a, #101e2a);
        }

        .portfolio-page .portfolio-card-cover.tone-light,
        .portfolio-page .portfolio-modal-cover.tone-light {
          background:
            radial-gradient(circle at 75% 25%, rgba(252,96,32,.13), transparent 45%),
            linear-gradient(135deg, #e6e6e6, #a8a8a8);
        }

        .portfolio-page .portfolio-cover-glow {
          position: absolute;
          z-index: -1;
          width: 230px;
          height: 230px;
          right: -80px;
          bottom: -150px;
          border-radius: 50%;
          background: rgba(252,96,32,.45);
          filter: blur(55px);
          opacity: .55;
          transition: opacity .35s ease, transform .5s ease;
        }

        .portfolio-page .portfolio-card:hover .portfolio-cover-glow {
          opacity: .9;
          transform: scale(1.2);
        }

        .portfolio-page .portfolio-cover-symbol {
          position: absolute;
          z-index: -1;
          width: 190px;
          height: 190px;
          object-fit: contain;
          opacity: .08;
          transition: transform .7s ease;
        }

        .portfolio-page .portfolio-card:hover .portfolio-cover-symbol {
          transform: rotate(12deg) scale(1.08);
        }

        .portfolio-page .portfolio-card-logo {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 68%;
          height: 105px;
          padding: 15px;
        }

        .portfolio-page .portfolio-card-logo img {
          display: block;
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          filter: drop-shadow(0 8px 20px rgba(0,0,0,.12));
          transition: transform .4s ease;
        }

        .portfolio-page .portfolio-card:hover .portfolio-card-logo img {
          transform: scale(1.06);
        }

        .portfolio-page .portfolio-card-number {
          position: absolute;
          top: 18px;
          left: 20px;
          color: rgba(255,255,255,.68);
          font-size: 10px;
          letter-spacing: .14em;
        }

        .portfolio-page .portfolio-card-open {
          position: absolute;
          right: 17px;
          top: 17px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 37px;
          height: 37px;
          border: 1px solid rgba(255,255,255,.3);
          border-radius: 50%;
          background: rgba(0,0,0,.12);
          color: #fff;
          transition: all .3s ease;
        }

        .portfolio-page .portfolio-card:hover .portfolio-card-open {
          border-color: var(--portfolio-orange);
          background: var(--portfolio-orange);
          transform: rotate(45deg);
        }

        .portfolio-page .portfolio-cover-caption {
          position: absolute;
          left: 20px;
          bottom: 17px;
          color: rgba(255,255,255,.65);
          font-size: 9px;
          letter-spacing: .14em;
          text-transform: uppercase;
        }

        /* CARD TEXT */

        .portfolio-page .portfolio-card-info {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 21px 22px 19px;
        }

        .portfolio-page .portfolio-card-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .portfolio-page .portfolio-card-category {
          color: #ff8958;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .12em;
          text-transform: uppercase;
        }

        .portfolio-page .portfolio-card-year {
          color: rgba(255,255,255,.38);
          font-size: 10px;
        }

        .portfolio-page .portfolio-card-info h3 {
          margin: 16px 0 9px;
          color: #fff;
          font-size: 22px;
          font-weight: 500;
          line-height: 1.2;
          letter-spacing: -.035em;
        }

        .portfolio-page .portfolio-card-info p {
          display: -webkit-box;
          overflow: hidden;
          margin: 0;
          color: rgba(255,255,255,.48);
          font-size: 12px;
          line-height: 1.7;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .portfolio-page .portfolio-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding-top: 17px;
          color: rgba(255,255,255,.45);
          font-size: 10px;
          letter-spacing: .04em;
        }

        .portfolio-page .portfolio-card-footer svg {
          color: var(--portfolio-orange);
          transition: transform .3s ease;
        }

        .portfolio-page .portfolio-card:hover .portfolio-card-footer svg {
          transform: translate(3px, -3px);
        }

        /* EMPTY STATE */

        .portfolio-page .portfolio-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 260px;
          padding: 35px;
          border: 1px dashed rgba(255,255,255,.16);
          border-radius: 17px;
          text-align: center;
        }

        .portfolio-page .portfolio-empty-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          margin-bottom: 17px;
          border: 1px solid rgba(252,96,32,.35);
          border-radius: 50%;
          color: var(--portfolio-orange);
        }

        .portfolio-page .portfolio-empty h3 {
          margin: 0 0 8px;
          color: #fff;
          font-size: 20px;
          font-weight: 500;
        }

        .portfolio-page .portfolio-empty p {
          max-width: 360px;
          margin: 0;
          color: rgba(255,255,255,.48);
          font-size: 13px;
          line-height: 1.7;
        }

        /* MODAL */

        .portfolio-modal-backdrop {
          position: fixed;
          z-index: 9999;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 25px;
          overflow-y: auto;
          background: rgba(0,0,0,.82);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .portfolio-modal {
          position: relative;
          width: min(100%, 820px);
          max-height: min(90vh, 950px);
          overflow-y: auto;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 22px;
          background: #101010;
          box-shadow: 0 30px 100px rgba(0,0,0,.5);
          scrollbar-width: thin;
          scrollbar-color: rgba(252,96,32,.5) transparent;
        }

        .portfolio-modal-close {
          position: absolute;
          z-index: 5;
          top: 17px;
          right: 17px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border: 1px solid rgba(255,255,255,.25);
          border-radius: 50%;
          background: rgba(0,0,0,.35);
          color: #fff;
          cursor: pointer;
          backdrop-filter: blur(10px);
          transition: all .25s ease;
        }

        .portfolio-modal-close:hover {
          border-color: var(--portfolio-orange);
          background: var(--portfolio-orange);
          transform: rotate(90deg);
        }

        .portfolio-modal-cover {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 270px;
          overflow: hidden;
          isolation: isolate;
          background:
            radial-gradient(circle at 75% 25%, rgba(252,96,32,.3), transparent 45%),
            linear-gradient(135deg, #292929, #101010);
        }

        .portfolio-modal-logo {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 65%;
          height: 140px;
          padding: 20px;
        }

        .portfolio-modal-logo img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }

        .portfolio-modal-cover-label {
          position: absolute;
          bottom: 22px;
          left: 28px;
          color: rgba(255,255,255,.65);
          font-size: 9px;
          letter-spacing: .17em;
        }

        .portfolio-modal-content {
          padding: 38px 45px 42px;
        }

        .portfolio-modal-meta {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--portfolio-orange);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .portfolio-meta-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: rgba(255,255,255,.35);
        }

        .portfolio-modal-content h2 {
          max-width: 650px;
          margin: 17px 0 14px;
          color: #fff;
          font-size: clamp(30px, 5vw, 48px);
          font-weight: 500;
          line-height: 1.08;
          letter-spacing: -.05em;
        }

        .portfolio-modal-summary {
          max-width: 620px;
          margin: 0;
          color: rgba(255,255,255,.57);
          font-size: 14px;
          line-height: 1.8;
        }

        .portfolio-case-divider {
          height: 1px;
          margin: 30px 0;
          background: rgba(255,255,255,.12);
        }

        .portfolio-case-details {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px 35px;
        }

        .portfolio-case-row-heading {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-bottom: 11px;
        }

        .portfolio-case-row-heading span {
          color: var(--portfolio-orange);
          font-size: 10px;
          letter-spacing: .08em;
        }

        .portfolio-case-row-heading h3 {
          margin: 0;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
        }

        .portfolio-case-row p {
          margin: 0;
          color: rgba(255,255,255,.53);
          font-size: 12px;
          line-height: 1.8;
        }

        .portfolio-modal-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-top: 38px;
          padding: 23px;
          border: 1px solid rgba(252,96,32,.2);
          border-radius: 14px;
          background:
            linear-gradient(110deg, rgba(252,96,32,.1), rgba(252,96,32,.025));
        }

        .portfolio-modal-cta > div > span {
          color: #fff;
          font-size: 13px;
          font-weight: 600;
        }

        .portfolio-modal-cta p {
          margin: 5px 0 0;
          color: rgba(255,255,255,.48);
          font-size: 11px;
          line-height: 1.6;
        }

        .portfolio-cta-button {
          display: inline-flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-height: 45px;
          padding: 0 18px;
          border: 0;
          border-radius: 999px;
          background: var(--portfolio-orange);
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          transition: background .25s ease, transform .25s ease;
        }

        .portfolio-cta-button:hover {
          background: var(--portfolio-orange-dark);
          transform: translateY(-2px);
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {
          .portfolio-page .portfolio-hero {
            min-height: 540px;
          }

          .portfolio-page .portfolio-hero-symbol {
            width: 330px;
            right: -65px;
          }

          .portfolio-page .portfolio-card {
            flex-basis: 320px;
            width: 320px;
          }

          .portfolio-page .portfolio-card-cover {
            height: 195px;
          }

          .portfolio-page .portfolio-lane-group {
            gap: 15px;
            padding-right: 15px;
          }
        }

        @media (max-width: 640px) {
          .portfolio-page .portfolio-hero {
            min-height: auto;
            padding: 130px 0 82px;
          }

          .portfolio-page .portfolio-hero::before {
            width: 330px;
            height: 330px;
            right: -190px;
          }

          .portfolio-page .portfolio-hero-symbol {
            width: 240px;
            right: -95px;
            top: 30%;
          }

          .portfolio-page .portfolio-eyebrow {
            margin-bottom: 22px;
            font-size: 10px;
          }

          .portfolio-page .portfolio-hero h1 {
            font-size: clamp(48px, 13vw, 68px);
            line-height: 1.02;
          }

          .portfolio-page .portfolio-hero-description {
            margin-top: 22px;
            font-size: 14px;
            line-height: 1.8;
          }

          .portfolio-page .portfolio-hero-bottom {
            margin-top: 28px;
            font-size: 9px;
          }

          .portfolio-page .portfolio-work {
            padding: 55px 0 85px;
          }

          .portfolio-page .portfolio-section-heading {
            display: block;
            margin-bottom: 28px;
          }

          .portfolio-page .portfolio-section-heading h2 {
            font-size: 35px;
          }

          .portfolio-page .portfolio-section-heading p {
            margin-top: 13px;
            text-align: left;
          }

          .portfolio-page .portfolio-filters {
            gap: 7px;
            padding: 17px 0 22px;
            margin-bottom: 27px;
          }

          .portfolio-page .portfolio-filter-label {
            width: 100%;
            margin: 0 0 5px;
          }

          .portfolio-page .portfolio-filter {
            min-height: 34px;
            padding: 0 13px;
            font-size: 10px;
          }

          .portfolio-page .portfolio-lanes {
            gap: 13px;
          }

          .portfolio-page .portfolio-lane {
            overflow-x: hidden;
            -webkit-mask-image: linear-gradient(
              90deg,
              transparent,
              #000 2%,
              #000 98%,
              transparent
            );
            mask-image: linear-gradient(
              90deg,
              transparent,
              #000 2%,
              #000 98%,
              transparent
            );
          }

          .portfolio-page .portfolio-lane-forward .portfolio-lane-track {
            animation-duration: 42s;
          }

          .portfolio-page .portfolio-lane-reverse .portfolio-lane-track {
            animation-duration: 42s;
          }

          .portfolio-page .portfolio-card {
            flex-basis: min(78vw, 315px);
            width: min(78vw, 315px);
            border-radius: 15px;
          }

          .portfolio-page .portfolio-card-cover {
            height: 185px;
          }

          .portfolio-page .portfolio-card-info {
            padding: 18px 18px 17px;
          }

          .portfolio-page .portfolio-card-info h3 {
            font-size: 20px;
          }

          .portfolio-page .portfolio-lanes-intro {
            align-items: flex-start;
            flex-direction: column;
            gap: 8px;
          }

          .portfolio-page .portfolio-modal-backdrop {
            align-items: flex-end;
            padding: 10px;
          }

          .portfolio-page .portfolio-modal {
            max-height: 92vh;
            border-radius: 19px;
          }

          .portfolio-page .portfolio-modal-cover {
            height: 195px;
          }

          .portfolio-page .portfolio-modal-content {
            padding: 27px 22px 25px;
          }

          .portfolio-page .portfolio-modal-content h2 {
            font-size: 32px;
          }

          .portfolio-page .portfolio-modal-summary {
            font-size: 13px;
          }

          .portfolio-page .portfolio-case-details {
            grid-template-columns: 1fr;
            gap: 23px;
          }

          .portfolio-page .portfolio-modal-cta {
            align-items: flex-start;
            flex-direction: column;
            padding: 19px;
          }

          .portfolio-page .portfolio-cta-button {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .portfolio-page .portfolio-lane-track {
            animation: none !important;
            transform: none !important;
          }

          .portfolio-page *,
          .portfolio-page *::before,
          .portfolio-page *::after {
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
        <section className="portfolio-hero">
          <img
            className="portfolio-hero-symbol"
            src={A.symbolWhite}
            alt=""
          />

          <div className="wrap">
            <div className="portfolio-hero-content">
              <motion.div
                className="portfolio-eyebrow"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease }}
              >
                SITY · Our work
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease }}
              >
                O nosso pensamento{" "}
                <span>em acção.</span>
              </motion.h1>

              <motion.p
                className="portfolio-hero-description"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease }}
              >
                Cada projecto começa com uma ideia. Explore o trabalho que
                desenvolvemos em branding, design, marketing digital e
                conteúdo — e descubra o pensamento por trás de cada entrega.
              </motion.p>

              <motion.div
                className="portfolio-hero-bottom"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <Sparkles size={15} />
                <span>Estratégia. Criatividade. Impacto.</span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="portfolio-work">
          <div className="wrap">
            <motion.div
              className="portfolio-section-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease }}
            >
              <div>
                <span className="portfolio-section-kicker">
                  O nosso portfólio
                </span>

                <h2>
                  Ideias transformadas
                  <br />
                  em experiências
                  <span style={{ color: "#FC6020" }}>.</span>
                </h2>

                <div className="portfolio-count">
                  <strong>{list.length.toString().padStart(2, "0")}</strong>
                  <span>
                    {list.length === 1 ? "projecto apresentado" : "projectos apresentados"}
                  </span>
                </div>
              </div>

              <p>
                Não fazemos apenas trabalho visual. Criamos experiências,
                identidades e soluções pensadas para aproximar marcas das
                pessoas.
              </p>
            </motion.div>

            {/* FILTERS */}
            <div
              className="portfolio-filters"
              role="tablist"
              aria-label="Filtrar projectos por categoria"
            >
              <span className="portfolio-filter-label">Filtrar por</span>

              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={cat === category}
                  className={`portfolio-filter ${
                    cat === category ? "active" : ""
                  }`}
                  onClick={() => setCat(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* PROJECT LANES */}
            <AnimatePresence mode="wait">
              {list.length ? (
                <motion.div
                  key={cat}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="portfolio-lanes-intro">
                    <span>
                      <Layers3 size={14} />
                      Projectos em destaque
                    </span>

                    <span className="portfolio-lanes-hint">
                      Passe o cursor para explorar
                      <MoveRight size={14} />
                    </span>
                  </div>

                  <div className="portfolio-lanes">
                    {renderLane(firstRow, "forward", "first")}
                    {renderLane(rowTwo, "reverse", "second")}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  className="portfolio-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <span className="portfolio-empty-icon">
                    <Layers3 size={20} />
                  </span>

                  <h3>Novos projectos a caminho.</h3>

                  <p>
                    Ainda não existem projectos nesta categoria. Estamos
                    continuamente a criar algo novo.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* <QuickContact /> */}
      </main>

      <Footer />

      <AnimatePresence>
        {sel && (
          <CaseModal
            p={sel}
            onClose={() => setSel(null)}
            onBook={() => setBook(true)}
          />
        )}

        {book && <Booking onClose={() => setBook(false)} />}
      </AnimatePresence>
    </div>
  );
}
