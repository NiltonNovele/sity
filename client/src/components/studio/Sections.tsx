/* Reusable page sections: partner marquee, services, about and the closing call to action. */
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { A, INSTAGRAM, partners, services, team, waLink } from "@/data";
import { ease } from "@/components/sity";
import { Fade, RevealText } from "./Text";

export function Marquee() {
  const reduced = useReducedMotion();
  return (
    <section className="st-marq" aria-label="Clientes e parceiros">
      <div className="st-wrap"><p className="st-eyebrow">Marcas que confiam no nosso trabalho</p></div>
      <div className="st-marq-view">
        <div className="st-marq-track" style={reduced ? { animation: "none" } : undefined}>
          {[...partners, ...partners, ...partners, ...partners].map((p, i) => (
            <img key={i} src={p.src} alt={i < partners.length ? p.name : ""} aria-hidden={i >= partners.length} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="st-sec st-services" id="servicos">
      <div className="st-glow st-glow-r" aria-hidden />
      <div className="st-wrap">
        <header className="st-sec-head">
          <p className="st-eyebrow">O que fazemos</p>
          <RevealText inView className="st-h2" lines={[["Da", { t: "estratégia", em: true }], ["à execução."]]} />
        </header>
        <ul className="st-svc">
          {services.map((s, i) => (
            <motion.li key={s.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.8, delay: i * 0.06, ease }}>
              <div className="st-svc-row" tabIndex={0}>
                <span className="st-svc-no">{s.no}</span>
                <span className="st-svc-name">{s.name}</span>
                <span className="st-svc-text">{s.text}</span>
                <span className="st-svc-go" aria-hidden><ArrowUpRight size={22} /></span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="st-sec st-about" id="sobre">
      <div className="st-wrap st-about-grid">
        <Fade className="st-about-side">
          <p className="st-eyebrow">Sobre a Sity</p>
          <p className="st-about-loc"><MapPin size={14} /> Maputo, Moçambique</p>
        </Fade>
        <div className="st-about-main">
          <RevealText inView className="st-statement" lines={[["Pensamento", { t: "corporativo.", em: true }], ["Comunicação humana."]]} />
          <div className="st-about-cols">
            <Fade delay={0.1}><p>Agência criativa moçambicana que une estratégia, design, comunicação digital e produção audiovisual. <b>Transformamos ideias em comunicação com propósito.</b></p></Fade>
            <Fade delay={0.2}><p>Corporate But Social: a excelência de uma empresa, com a proximidade de quem comunica com pessoas.</p></Fade>
          </div>
          <Fade delay={0.1} className="st-team">
            {team.map(m => <div key={m.name}><b>{m.name}</b><span>{m.role}</span></div>)}
            <p className="st-sign">From Mozambique to the World.</p>
          </Fade>
        </div>
      </div>
    </section>
  );
}

export function CtaStage({ onBook, title = [["O próximo grande"], ["projecto pode", { t: "ser o seu.", em: true }]] as any }: { onBook: () => void; title?: any }) {
  return (
    <section className="st-cta-sec">
      <div className="st-cta st-grad">
        <div className="st-ripple" aria-hidden />
        <img className="st-cta-sym" src={A.symbolWhite} alt="" aria-hidden />
        <div className="st-cta-copy">
          <p className="st-eyebrow ink">Vamos conversar</p>
          <RevealText inView className="st-h2 ink" lines={title} />
        </div>
        <Fade className="st-cta-card" delay={0.15}>
          <b>Conte-nos a sua ideia.</b>
          <span>Respondemos com uma direcção clara.</span>
          <button className="st-btn st-btn-ink" onClick={onBook}>Iniciar um projecto <ArrowUpRight size={16} /></button>
          <div className="st-cta-links">
            <a href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">@sity_creative_agency</a>
          </div>
        </Fade>
      </div>
    </section>
  );
}
