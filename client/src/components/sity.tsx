/* SITY Creative Agency: shared components, data and helpers.
   Exports match the imports used by Portfolio.tsx: Header, Footer, Booking, ProjectCard, CaseModal,
   categories, projects, type Project. */
import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Check, Instagram, Linkedin, Mail, MapPin, Menu, MessageCircle, Phone, X,
} from "lucide-react";
import { toast } from "sonner";
import "../sity.css";

/* ---------- ASSETS ---------- */
export const A = {
  logoWhite: "/sity/logos/SITY_Horizontal_White@3x.png",
  logoBlack: "/sity/logos/SITY_Horizontal_Black@3x.png",
  logoColor: "/sity/logos/SITY_Horizontal_Principal@3x.png",
  symbol: "/sity/logos/SITY_Symbol_Principal@3x.png",
  symbolWhite: "/sity/logos/SITY_Symbol_White@3x.png",
  symbolBlack: "/sity/logos/SITY_Symbol_Black@3x.png",
  vertical: "/sity/logos/SITY_Vertical_Principal@3x.png",
};

export const WHATSAPP = "258848783203";
export const waLink = (text = "Olá! Gostaria de falar com a Sity Creative Agency.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const INSTAGRAM = "https://www.instagram.com/sity_creative_agency/";
export const EMAIL = "geral@sity.co.mz"; /* TODO: brief says "a disponibilizar pela agência" */

/* ---------- DATA ---------- */
export const partners = [
  { name: "WIM — A Arte de Moderar Eventos", src: "/sity/partners/p1.png" },
  { name: "Oliveira Skin", src: "/sity/partners/p2.png" },
  { name: "Túlio Domingos", src: "/sity/partners/p3.png" },
  { name: "Chonguile School", src: "/sity/partners/p4.png" },
  { name: "BP", src: "/sity/partners/p5.png" },
  { name: "Bordina Muala", src: "/sity/partners/p6.png" },
];

export const categories = ["Todos", "Branding", "Design Gráfico", "Marketing Digital", "Redes Sociais", "Produção Audiovisual", "Fotografia", "Web"];

export type Project = {
  title: string; client: string; cat: string; year: string; logo: string; tone: 0 | 1 | 2;
  summary: string; challenge: string; strategy: string; execution: string; results: string;
};

/* TODO: categories, years and copy below are placeholders. Confirm with the agency, then add real images. */
const PENDING = "Conteúdo a confirmar com o cliente.";
export const projects: Project[] = [
  {
    title: "Oliveira Skin", client: "Oliveira Skin", cat: "Marketing Digital", year: "2024", logo: partners[1].src, tone: 0,
    summary: "Comunicação digital & direcção criativa.",
    challenge: "Fortalecer a comunicação digital da marca através de conteúdos visualmente consistentes e orientados para a apresentação dos seus produtos.",
    strategy: "Combinar direcção criativa, design gráfico e produção audiovisual para desenvolver uma comunicação alinhada com o posicionamento da marca.",
    execution: "Desenvolvimento de conteúdos promocionais, materiais gráficos e vídeos publicitários para plataformas digitais.",
    results: "A preencher após validação dos resultados e indicadores do projecto.",
  },
  { title: "WIM", client: "WIM — A Arte de Moderar Eventos", cat: "Branding", year: "2024", logo: partners[0].src, tone: 1,
    summary: "Identidade e presença de marca para moderação de eventos.", challenge: PENDING, strategy: PENDING, execution: PENDING, results: "A preencher após validação dos resultados e indicadores do projecto." },
  { title: "Túlio Domingos", client: "Túlio Domingos", cat: "Redes Sociais", year: "2024", logo: partners[2].src, tone: 2,
    summary: "Conteúdo e comunicação para o MC «O teu MC, a tua voz».", challenge: PENDING, strategy: PENDING, execution: PENDING, results: "A preencher após validação dos resultados e indicadores do projecto." },
  { title: "Chonguile School", client: "Chonguile School", cat: "Design Gráfico", year: "2023", logo: partners[3].src, tone: 0,
    summary: "Materiais gráficos institucionais.", challenge: PENDING, strategy: PENDING, execution: PENDING, results: "A preencher após validação dos resultados e indicadores do projecto." },
  { title: "BP", client: "BP", cat: "Produção Audiovisual", year: "2023", logo: partners[4].src, tone: 1,
    summary: "Conteúdos audiovisuais para plataformas digitais.", challenge: PENDING, strategy: PENDING, execution: PENDING, results: "A preencher após validação dos resultados e indicadores do projecto." },
  { title: "Bordina Muala", client: "Bordina Muala", cat: "Fotografia", year: "2023", logo: partners[5].src, tone: 2,
    summary: "Fotografia e imagem de marca.", challenge: PENDING, strategy: PENDING, execution: PENDING, results: "A preencher após validação dos resultados e indicadores do projecto." },
];

/* ---------- MOTION HELPERS ---------- */
export const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, y = 32, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </motion.div>
  );
}


/* ---------- HEADER ---------- */

const nav = [
  { label: "Início", href: "/" },
  { label: "Sobre Nós", href: "/about" },
  { label: "Serviços", href: "/services" },
  { label: "Projectos", href: "/portfolio" },
  { label: "Insights", href: "/insights" },
  { label: "Contactos", href: "/contact" },
];

function NavLink({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const [loc] = useLocation();
  const active = loc === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${className ?? ""}${active ? " on" : ""}`.trim()}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

export function Header({ onBook }: { onBook: () => void }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [loc] = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [loc]);

  useEffect(() => {
    const handleScroll = () => setSolid(window.scrollY > 30);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <motion.header
        className={`hdr ${solid ? "scrolled" : ""} ${open ? "menu-open" : ""}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease }}
      >
        <div className="hdr-pill">
          <Link
            href="/"
            className="hdr-logo"
            aria-label="Sity Creative Agency — início"
          >
            <img src={A.logoWhite} alt="Sity Creative Agency" />
          </Link>

          <nav className="hdr-nav" aria-label="Navegação principal">
            {nav.map((item) => (
              <NavLink key={item.href} href={item.href}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hdr-right">
            <button
              className="hdr-cta"
              onClick={onBook}
            >
              <span>Iniciar projecto</span>
              <span className="hdr-cta-icon">
                <ArrowUpRight size={15} />
              </span>
            </button>

            <button
              className="hdr-burger"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                >
                  {open ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.nav
              className="mobile-menu"
              aria-label="Navegação móvel"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.28, ease }}
            >
              <div className="mobile-menu-top">
                <span>MENU</span>
                <span className="mobile-menu-index">SITY® — MAPUTO</span>
              </div>

              <div className="mobile-menu-links">
                {nav.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.045, ease }}
                  >
                    <NavLink
                      href={item.href}
                      onClick={() => setOpen(false)}
                    >
                      <span className="mobile-link-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{item.label}</span>
                      <ArrowUpRight size={18} />
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              <button
                className="mobile-menu-cta"
                onClick={() => {
                  setOpen(false);
                  onBook();
                }}
              >
                Iniciar um projecto
                <ArrowUpRight size={18} />
              </button>

              <div className="mobile-menu-bottom">
                <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                  Instagram <ArrowUpRight size={13} />
                </a>
                <span>Corporate But Social.</span>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      <a
        className="wa-float"
        href={waLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle size={21} />
      </a>
    </>
  );
}

/* ---------- FORMS ---------- */
const interests = ["Branding", "Gestão de Redes Sociais", "Produção Audiovisual", "Marketing Digital", "Website", "Consultoria Criativa", "Outro"];
const budgets = ["Abaixo de 25.000 MT", "25.000 – 50.000 MT", "50.000 – 100.000 MT", "100.000 – 250.000 MT", "Acima de 250.000 MT"];

/* No backend yet: the form opens WhatsApp with the message pre-filled. Swap `send` for an API call when ready. */
function send(text: string) { window.open(waLink(text), "_blank", "noopener"); }

/* The commercial form. Used inside the modal and inline on /contact. */

export function BookingForm({ onClose }: { onClose?: () => void }) {
  const [f, setF] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    about: "",
    msg: "",
    budget: "",
    ok: false,
  });

  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);

  const set = (key: string, value: string | boolean) => {
    setF((current) => ({ ...current, [key]: value }));
  };

  const validEmail = /\S+@\S+\.\S+/.test(f.email);

  const canContinue = () => {
    if (step === 1) {
      return (
        f.name.trim().length > 0 &&
        validEmail
      );
    }

    if (step === 2) {
      return (
        f.about.trim().length > 0 &&
        f.msg.trim().length > 0
      );
    }

    return f.ok;
  };

  const next = () => {
    if (canContinue()) {
      setStep((current) => Math.min(current + 1, 3));
    }
  };

  const previous = () => {
    setStep((current) => Math.max(current - 1, 1));
  };

  const submit = () => {
    const message = `Olá! Sou ${f.name}${f.company ? `, da empresa ${f.company}` : ""}.

Interesse: ${f.about}
Investimento estimado: ${f.budget || "Não especificado"}
Email: ${f.email}
Telefone: ${f.phone || "Não especificado"}

Sobre o projecto:
${f.msg}

Gostaria de conversar com a Sity Creative Agency sobre este projecto.`;

    window.open(waLink(message), "_blank", "noopener,noreferrer");

    setDone(true);
    toast.success("A sua mensagem está preparada no WhatsApp.");
  };

  const progress = (step / 3) * 100;

  if (done) {
    return (
      <div className="booking-wizard booking-success">
        <span className="booking-success-icon">
          <Check size={30} />
        </span>

        <span className="contact-kicker">MESSAGE PREPARED</span>

        <h2>
          Estamos prontos para <span className="hl">conversar.</span>
        </h2>

        <p>
          A sua mensagem foi preparada no WhatsApp. Confirme e envie
          a mensagem para iniciar a conversa connosco.
        </p>

        <div className="booking-success-actions">
          <button
            type="button"
            className="btn btn-o"
            onClick={() => {
              setDone(false);
              setStep(1);
              setF({
                name: "",
                company: "",
                email: "",
                phone: "",
                about: "",
                msg: "",
                budget: "",
                ok: false,
              });
            }}
          >
            Novo pedido <ArrowRight size={17} />
          </button>

          {onClose && (
            <button
              type="button"
              className="booking-back-button"
              onClick={onClose}
            >
              Fechar
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="booking-wizard">
      {/* PROGRESS */}
      <div className="wizard-progress">
        <div className="wizard-progress-top">
          <span>PROJECT ENQUIRY</span>
          <span>STEP 0{step} / 03</span>
        </div>

        <div
          className="wizard-progress-track"
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={3}
        >
          <span style={{ width: `${progress}%` }} />
        </div>

        <div className="wizard-steps">
          {["Os seus dados", "O projecto", "Confirmação"].map(
            (label, index) => (
              <span
                key={label}
                className={step >= index + 1 ? "active" : ""}
              >
                {label}
              </span>
            )
          )}
        </div>
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="wizard-content" key="step-1">
          <div className="wizard-heading">
            <span className="contact-kicker">01 — GET TO KNOW YOU</span>
            <h2>
              Primeiro, <span className="hl">quem é?</span>
            </h2>
            <p>
              Vamos começar com algumas informações para podermos
              entrar em contacto consigo.
            </p>
          </div>

          <div className="wizard-fields">
            <label>
              Nome completo <span>*</span>
              <input
                type="text"
                placeholder="O seu nome"
                value={f.name}
                onChange={(e) => set("name", e.target.value)}
                autoComplete="name"
                required
              />
            </label>

            <label>
              Empresa / Marca
              <input
                type="text"
                placeholder="Nome da empresa ou marca"
                value={f.company}
                onChange={(e) => set("company", e.target.value)}
                autoComplete="organization"
              />
            </label>

            <label>
              Email <span>*</span>
              <input
                type="email"
                placeholder="exemplo@email.com"
                value={f.email}
                onChange={(e) => set("email", e.target.value)}
                autoComplete="email"
                required
              />
              {f.email && !validEmail && (
                <small className="wizard-error">
                  Introduza um endereço de email válido.
                </small>
              )}
            </label>

            <label>
              Telefone / WhatsApp
              <input
                type="tel"
                placeholder="+258 ..."
                value={f.phone}
                onChange={(e) => set("phone", e.target.value)}
                autoComplete="tel"
              />
            </label>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="wizard-content" key="step-2">
          <div className="wizard-heading">
            <span className="contact-kicker">02 — YOUR PROJECT</span>
            <h2>
              Conte-nos a sua <span className="hl">ideia.</span>
            </h2>
            <p>
              Queremos compreender aquilo que procura e como podemos
              ajudar a concretizar a sua visão.
            </p>
          </div>

          <div className="wizard-fields">
            <label>
              Que serviço procura? <span>*</span>
              <select
                value={f.about}
                onChange={(e) => set("about", e.target.value)}
                required
              >
                <option value="" disabled>
                  Seleccione uma opção
                </option>
                {interests.map((interest) => (
                  <option key={interest} value={interest}>
                    {interest}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Investimento estimado
              <select
                value={f.budget}
                onChange={(e) => set("budget", e.target.value)}
              >
                <option value="">Seleccione uma opção</option>
                {budgets.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
            </label>

            <label className="wizard-full">
              Fale-nos um pouco sobre o projecto. <span>*</span>
              <textarea
                rows={5}
                placeholder="Qual é a sua ideia? Quais são os seus objectivos? O que gostaria de alcançar?"
                value={f.msg}
                onChange={(e) => set("msg", e.target.value)}
                required
              />
            </label>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="wizard-content" key="step-3">
          <div className="wizard-heading">
            <span className="contact-kicker">03 — FINAL DETAILS</span>
            <h2>
              Tudo <span className="hl">pronto?</span>
            </h2>
            <p>
              Reveja os seus dados antes de iniciar a conversa com
              a nossa equipa.
            </p>
          </div>

          <div className="wizard-review">
            <div>
              <small>NOME</small>
              <strong>{f.name}</strong>
            </div>

            {f.company && (
              <div>
                <small>EMPRESA / MARCA</small>
                <strong>{f.company}</strong>
              </div>
            )}

            <div>
              <small>EMAIL</small>
              <strong>{f.email}</strong>
            </div>

            {f.phone && (
              <div>
                <small>TELEFONE</small>
                <strong>{f.phone}</strong>
              </div>
            )}

            <div>
              <small>SERVIÇO</small>
              <strong>{f.about}</strong>
            </div>

            <div>
              <small>INVESTIMENTO ESTIMADO</small>
              <strong>{f.budget || "Não especificado"}</strong>
            </div>

            <div className="wizard-review-message">
              <small>SOBRE O PROJECTO</small>
              <p>{f.msg}</p>
            </div>
          </div>

          <label className="wizard-consent">
            <input
              type="checkbox"
              checked={f.ok}
              onChange={(e) => set("ok", e.target.checked)}
            />
            <span>
              Autorizo a utilização dos meus dados para efeitos de
              contacto e resposta ao meu pedido, de acordo com a
              Política de Privacidade.
            </span>
          </label>
        </div>
      )}

      {/* NAVIGATION */}
      <div className="wizard-navigation">
        {step > 1 ? (
          <button
            type="button"
            className="booking-back-button"
            onClick={previous}
          >
            Voltar
          </button>
        ) : (
          <span className="wizard-required-note">* Campos obrigatórios</span>
        )}

        {step < 3 ? (
          <button
            type="button"
            className="btn btn-o wizard-next"
            onClick={next}
            disabled={!canContinue()}
          >
            Continuar <ArrowRight size={17} />
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-o wizard-next"
            onClick={submit}
            disabled={!canContinue()}
          >
            Enviar pedido <ArrowRight size={17} />
          </button>
        )}
      </div>
    </div>
  );
}

export function Booking({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden"; window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [onClose]);
  return (
    <motion.div className="modal-bg" role="dialog" aria-modal="true" aria-label="Iniciar um projecto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal booking" onClick={e => e.stopPropagation()} initial={{ y: 40, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease }}>
        <button className="modal-x" onClick={onClose} aria-label="Fechar"><X size={20} /></button>
        <BookingForm onClose={onClose} />
      </motion.div>
    </motion.div>
  );
}

export function QuickContact() {
  const [f, setF] = useState({ name: "", email: "", phone: "", msg: "", ok: false });
  const [done, setDone] = useState(false);
  const set = (k: string, v: string | boolean) => setF(s => ({ ...s, [k]: v }));
  const valid = f.name && /\S+@\S+\.\S+/.test(f.email) && f.msg && f.ok;
  return (
    <section className="sec dark" id="contactos">
      <div className="wrap contact-grid">
        <Reveal>
          <p className="label">Let's talk</p>
          <h2 className="h2">Tem alguma questão ou uma <span className="hl">ideia em mente?</span></h2>
          <p className="lead">Partilhe connosco a sua questão, necessidade ou ideia. Estamos disponíveis para ouvir e ajudá-lo a encontrar a solução mais adequada.</p>
          <ul className="contact-list">
            <li><MapPin size={18} /> Maputo, Moçambique</li>
            <li><Phone size={18} /> <a href={waLink()} target="_blank" rel="noreferrer">+258 84 87 83 203</a></li>
            <li><Instagram size={18} /> <a href={INSTAGRAM} target="_blank" rel="noreferrer">@sity_creative_agency</a></li>
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="qform">
            {done ? (
              <div className="done"><span className="done-ic"><Check size={28} /></span><p>A sua mensagem foi enviada com sucesso. Obrigado por entrar em contacto com a Sity Creative Agency.</p></div>
            ) : (
              <>
                <label>Nome completo<input value={f.name} onChange={e => set("name", e.target.value)} autoComplete="name" /></label>
                <div className="two">
                  <label>Email<input type="email" value={f.email} onChange={e => set("email", e.target.value)} autoComplete="email" /></label>
                  <label>Telefone / WhatsApp<input type="tel" value={f.phone} onChange={e => set("phone", e.target.value)} autoComplete="tel" /></label>
                </div>
                <label>A sua mensagem<textarea rows={4} placeholder="Conte-nos como podemos ajudá-lo." value={f.msg} onChange={e => set("msg", e.target.value)} /></label>
                <label className="consent"><input type="checkbox" checked={f.ok} onChange={e => set("ok", e.target.checked)} /><span>Autorizo a utilização dos meus dados para resposta ao meu pedido.</span></label>
                <button className="btn btn-o" disabled={!valid} onClick={() => { send(`Olá! Sou ${f.name} (${f.email}${f.phone ? `, ${f.phone}` : ""}).\n\n${f.msg}`); setDone(true); }}>Enviar mensagem <ArrowRight size={17} /></button>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- PROJECT CARD + CASE MODAL ---------- */
export function ProjectCard({ p, i, onOpen }: { p: Project; i: number; onOpen: () => void }) {
  return (
    <motion.article className="pcard" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease }} layout>
      <button className="pcard-btn" onClick={onOpen} aria-label={`Ver projecto ${p.title}`}>
        <div className={`pcover tone-${p.tone}`}>
          <img className="pcover-sym" src={A.symbolWhite} alt="" />
          <div className="pcover-logo"><img src={p.logo} alt={p.client} loading="lazy" /></div>
          <span className="pcover-no">{String(i + 1).padStart(2, "0")}</span>
          <span className="pcover-go"><ArrowUpRight size={20} /></span>
        </div>
        <div className="pmeta">
          <div><h3>{p.title}</h3><p>{p.summary}</p></div>
          <div className="pmeta-r"><span className="chip">{p.cat}</span><small>{p.year}</small></div>
        </div>
      </button>
    </motion.article>
  );
}

export function CaseModal({ p, onClose, onBook }: { p: Project; onClose: () => void; onBook: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden"; window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [onClose]);
  const rows: [string, string][] = [["O desafio", p.challenge], ["A estratégia", p.strategy], ["A execução", p.execution], ["Resultados", p.results]];
  return (
    <motion.div className="modal-bg" role="dialog" aria-modal="true" aria-label={p.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal case" onClick={e => e.stopPropagation()} initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease }}>
        <button className="modal-x" onClick={onClose} aria-label="Fechar"><X size={20} /></button>
        <div className={`pcover tone-${p.tone} case-cover`}>
          <img className="pcover-sym" src={A.symbolWhite} alt="" />
          <div className="pcover-logo"><img src={p.logo} alt={p.client} /></div>
        </div>
        <div className="case-body">
          <p className="label">{p.cat} · {p.year}</p>
          <h2>{p.title}</h2>
          <p className="case-sum">{p.summary}</p>
          <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <button className="btn btn-o" onClick={() => { onClose(); onBook(); }}>Iniciar um projecto <ArrowRight size={17} /></button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- FOOTER ---------- */

export function Footer() {
  const socials = [
    { label: "Instagram", href: INSTAGRAM, Icon: Instagram },
    { label: "LinkedIn", href: "https://www.linkedin.com/", Icon: Linkedin },
    { label: "WhatsApp", href: waLink(), Icon: MessageCircle },
    { label: "Email", href: `mailto:${EMAIL}`, Icon: Mail },
  ];

  return (
    <footer className="sity-footer">
      <div className="sity-footer-wrap">
        <div className="sity-footer-main">
          <div className="sity-footer-brand">
            <a href="/" className="sity-footer-logo-link" aria-label="Sity Creative Agency — Página inicial">
              <img className="sity-footer-logo" src={A.logoWhite} alt="Sity Creative Agency" />
            </a>

            <p className="sity-footer-description">
              Uma agência criativa moçambicana. Estratégia, criatividade e
              comunicação para marcas com ambição.
            </p>
          </div>

          <div className="sity-footer-side">
            <nav className="sity-footer-nav" aria-label="Navegação do rodapé">
              {nav.slice(0, 3).map((n) => (
                <Link key={n.label} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>

            <div className="sity-footer-socials">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(href.startsWith("mailto:")
                    ? {}
                    : { target: "_blank", rel: "noreferrer" })}
                >
                  <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="sity-footer-bottom">
          <span>
            © {new Date().getFullYear()} Sity Creative Agency. Todos os direitos
            reservados.
          </span>

          <a
            href="https://synctechx.com"
            target="_blank"
            rel="noreferrer"
            className="sity-footer-credit"
          >
            Desenvolvido por{" "}
            <strong>
              SyncTech<span>X</span>
            </strong>{" "}
            ↗
          </a>
        </div>

        {/* Assinatura gigante: ajusta-se sempre à largura disponível */}
        <svg
          className="sity-footer-wordmark"
          viewBox="0 0 1000 104"
          aria-hidden="true"
          focusable="false"
        >
          <text x="2" y="127" textLength="996" lengthAdjust="spacingAndGlyphs">
            SITY AGENCY
          </text>
        </svg>
      </div>

      <style>{`
        .sity-footer {
          --footer-orange: #f47b35;
          --footer-muted: rgba(255, 255, 255, 0.52);
          --footer-line: rgba(255, 255, 255, 0.12);
          background: #101010;
          color: #ffffff;
          overflow: hidden;
        }

        .sity-footer *,
        .sity-footer *::before,
        .sity-footer *::after {
          box-sizing: border-box;
        }

        .sity-footer-wrap {
          width: min(1320px, calc(100% - 112px));
          margin-inline: auto;
          padding-top: 56px;
        }

        .sity-footer a {
          text-decoration: none;
        }

        .sity-footer a:focus-visible {
          outline: 2px solid var(--footer-orange);
          outline-offset: 4px;
        }

        /* PRINCIPAL */

        .sity-footer-main {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 40px;
          padding-bottom: 40px;
        }

        .sity-footer-logo-link {
          display: inline-flex;
        }

        .sity-footer-logo {
          display: block;
          width: 120px;
          height: auto;
        }

        .sity-footer-description {
          max-width: 340px;
          margin: 18px 0 0;
          color: var(--footer-muted);
          font-size: 13px;
          line-height: 1.7;
        }

        .sity-footer-side {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 28px;
        }

        .sity-footer-nav {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 32px;
        }

        .sity-footer-nav a {
          padding-block: 4px;
          color: rgba(255, 255, 255, 0.78);
          font-size: 13px;
          font-weight: 500;
          transition: color 0.25s ease;
        }

        .sity-footer-nav a:hover {
          color: var(--footer-orange);
        }

        .sity-footer-socials {
          display: flex;
          gap: 10px;
        }

        .sity-footer-socials a {
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          border: 1px solid var(--footer-line);
          border-radius: 50%;
          color: #ffffff;
          transition:
            background 0.25s ease,
            border-color 0.25s ease,
            color 0.25s ease;
        }

        .sity-footer-socials a:hover {
          border-color: var(--footer-orange);
          background: var(--footer-orange);
          color: #101010;
        }

        /* CRÉDITOS */

        .sity-footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px 24px;
          padding-block: 22px;
          border-top: 1px solid var(--footer-line);
          color: var(--footer-muted);
          font-size: 11px;
          line-height: 1.6;
        }

        .sity-footer-credit {
          color: inherit;
        }

        .sity-footer-credit strong {
          color: #ffffff;
          font-weight: 700;
          transition: color 0.25s ease;
        }

        .sity-footer-credit strong span,
        .sity-footer-credit:hover strong {
          color: var(--footer-orange);
        }

        /* ASSINATURA GIGANTE */

        .sity-footer-wordmark {
          display: block;
          width: 100%;
          height: auto;
          margin-top: 18px;
          overflow: hidden;
          pointer-events: none;
          user-select: none;
        }

        .sity-footer-wordmark text {
          fill: rgba(255, 255, 255, 0.055);
          font-family: inherit;
          font-size: 172px;
          font-weight: 800;
          letter-spacing: -0.05em;
        }

        /* TABLET E TELEMÓVEL */

        @media (max-width: 1000px) {
          .sity-footer-wrap {
            width: calc(100% - 64px);
          }
        }

        @media (max-width: 700px) {
          .sity-footer-wrap {
            width: calc(100% - 40px);
            padding-top: 44px;
          }

          .sity-footer-main {
            flex-direction: column;
            gap: 30px;
            padding-bottom: 30px;
          }

          .sity-footer-side {
            align-items: flex-start;
            gap: 24px;
          }

          .sity-footer-nav {
            gap: 8px 26px;
          }

          .sity-footer-socials a {
            width: 44px;
            height: 44px;
          }

          .sity-footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }

          .sity-footer-wordmark {
            margin-top: 8px;
          }
        }
      `}</style>
    </footer>
  );
}