/* SITY Creative Agency — Home. Black / white / orange, framer-motion reveals, lucide icons. */
import { useRef, useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Clapperboard, Globe, Megaphone, Palette } from "lucide-react";
import { A, Booking, CaseModal, Footer, Header, ProjectCard, QuickContact, Reveal, ease, partners, projects, type Project } from "@/components/sity";

const headline = [
  [{ t: "Criamos" }, { t: "marcas" }, { t: "que" }, { t: "se destacam.", hl: true }],
  [{ t: "Impulsionamos" }, { t: "negócios" }, { t: "que" }, { t: "querem" }, { t: "crescer.", hl: true }],
];

const pillars = [
  { no: "01", icon: Palette, title: "Brand", text: "Construímos marcas com identidade, personalidade e posicionamento." },
  { no: "02", icon: Megaphone, title: "Digital", text: "Transformamos a presença digital em oportunidades de relacionamento e crescimento." },
  { no: "03", icon: Clapperboard, title: "Content", text: "Produzimos conteúdos que captam atenção, despertam emoções e comunicam com propósito." },
  { no: "04", icon: Globe, title: "Experience", text: "Desenvolvemos experiências e soluções criativas que aproximam marcas e pessoas." },
];

const team = [
  { initials: "CS", name: "Cristiano Matias Sitoe", role: "Fundador & Director Geral", text: "Responsável pela visão estratégica e criativa da Sity, com actuação em design, produção audiovisual, fotografia, comunicação digital e desenvolvimento de marcas." },
  { initials: "SQ", name: "Sílvia Queco", role: "Assistente Executiva & Gestora de Redes Sociais", text: "Responsável pelo apoio à organização interna, acompanhamento de projectos, comunicação e gestão de redes sociais." },
];

export default function Home() {
  const [book, setBook] = useState(false);
  const [sel, setSel] = useState<Project | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const symY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const open = () => setBook(true);
  let w = 0;

  return (
    <div className="sity">
      <Header onBook={open} />
      <main>
        {/* HERO */}
        <section className="hero" ref={heroRef}>
          <div className="hero-glow" />
          <motion.img className="hero-sym" src={A.symbol} alt="" style={{ y: symY }} initial={{ opacity: 0, scale: 0.85, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.6, ease }} />
          <motion.div className="wrap hero-in" style={{ y: textY }}>
            <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>Estratégia. Criatividade. Comunicação.</motion.p>
            <h1 className="hero-h">
              {headline.map((line, li) => (
                <span className="hero-line" key={li}>
                  {line.map(word => (
                    <span className="mask" key={word.t}>
                      <motion.span className={word.hl ? "hl" : undefined} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.4 + 0.07 * w++, ease }}>{word.t}&nbsp;</motion.span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <motion.p className="hero-p" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8, ease }}>
              Transformamos ideias em comunicação com propósito. Unimos estratégia, design, marketing digital e produção audiovisual para transformar a forma como o seu negócio comunica, se posiciona e cresce.
            </motion.p>
            <motion.div className="hero-btns" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.8, ease }}>
              <button className="btn btn-o" onClick={open}>Iniciar um projecto <ArrowRight size={17} /></button>
              <Link href="/portfolio" className="btn btn-ghost">Explorar trabalhos</Link>
            </motion.div>
            <motion.div className="hero-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1 }}>
              <span className="hero-sig">Corporate But Social.</span>
              <span className="hero-tags">Branding <i /> Digital <i /> Audiovisual <i /> Design</span>
              <a href="#parceiros" className="hero-scroll" aria-label="Descer"><ArrowDown size={18} /></a>
            </motion.div>
          </motion.div>
        </section>

        {/* CLIENTS */}
        <section className="sec light tight" id="parceiros">
          <div className="wrap">
            <Reveal className="center">
              <p className="label">Clientes &amp; parceiros</p>
              <h2 className="h3">Marcas que confiam no nosso trabalho.</h2>
            </Reveal>
          </div>
          <div className="marquee" aria-label="Logótipos de clientes e parceiros">
            <div className="marquee-track">
              {[...partners, ...partners, ...partners, ...partners].map((p, i) => (
                <img key={i} src={p.src} alt={i < partners.length ? p.name : ""} aria-hidden={i >= partners.length} loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        {/* POSITIONING */}
        <section className="sec dark" id="sobre">
          <div className="wrap pos-grid">
            <Reveal>
              <p className="label">Quem somos</p>
              <h2 className="h2">Pensamento <span className="hl">corporativo.</span><br />Comunicação humana.</h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="lead">Os negócios precisam de mais do que visibilidade. Precisam de posicionamento, consistência e conexões relevantes com as pessoas que pretendem alcançar.</p>
              <p className="body">Na Sity combinamos pensamento estratégico e criatividade para desenvolver marcas que comunicam com clareza, despertam interesse e constroem valor. É possível ser corporativo, relevante e humano ao mesmo tempo. É essa a essência de <b className="hl">Corporate But Social.</b></p>
              <div className="pos-tri">
                <div><span>01</span>A estratégia dá direcção à criatividade.</div>
                <div><span>02</span>A criatividade dá significado à estratégia.</div>
                <div><span>03</span>As pessoas dão propósito às marcas.</div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SERVICES */}
        <section className="sec light" id="servicos">
          <div className="wrap">
            <Reveal className="sec-head">
              <div><p className="label">What we do</p><h2 className="h2">Da estratégia <span className="hl">à execução.</span></h2></div>
              <Link href="/services" className="link">Conhecer todos os serviços <ArrowUpRight size={17} /></Link>
            </Reveal>
            <div className="pillars">
              {pillars.map((p, i) => (
                <Reveal key={p.no} delay={i * 0.08} className="pillar-wrap">
                  <Link href="/services" className="pillar">
                    <span className="pillar-no">{p.no}</span>
                    <span className="pillar-ic"><p.icon size={26} strokeWidth={1.6} /></span>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <span className="pillar-go">Explorar solução <ArrowRight size={15} /></span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section className="sec dark" id="projectos">
          <div className="wrap">
            <Reveal className="sec-head">
              <div><p className="label">Selected work</p><h2 className="h2">Ideias transformadas <span className="hl">em realidade.</span></h2></div>
              <Link href="/portfolio" className="link">Explorar todos os trabalhos <ArrowUpRight size={17} /></Link>
            </Reveal>
            <div className="work-grid">{projects.slice(0, 3).map((p, i) => <ProjectCard key={p.title} p={p} i={i} onOpen={() => setSel(p)} />)}</div>
          </div>
        </section>

        {/* TEAM */}
        <section className="sec light">
          <div className="wrap">
            <Reveal><p className="label">The people behind the ideas</p><h2 className="h2">As pessoas por trás <span className="hl">das ideias.</span></h2></Reveal>
            <div className="team">
              {team.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.1}>
                  <div className="member">
                    <span className="avatar"><img src={A.symbolWhite} alt="" /><b>{m.initials}</b></span>
                    <div><h3>{m.name}</h3><span className="role">{m.role}</span><p>{m.text}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta">
          <img className="cta-sym" src={A.symbolBlack} alt="" />
          <Reveal className="wrap cta-in">
            <h2 className="h1">O próximo grande projecto pode ser <span className="blk">o seu.</span></h2>
            <p>Se procura fortalecer a sua marca, melhorar a comunicação do seu negócio ou desenvolver uma nova ideia, estamos preparados para construir esse caminho consigo.</p>
            <button className="btn btn-k" onClick={open}>Iniciar um projecto <ArrowRight size={17} /></button>
          </Reveal>
        </section>

        <QuickContact />
      </main>
      <Footer />
      <AnimatePresence>
        {sel && <CaseModal p={sel} onClose={() => setSel(null)} onBook={open} />}
        {book && <Booking onClose={() => setBook(false)} />}
      </AnimatePresence>
    </div>
  );
}
