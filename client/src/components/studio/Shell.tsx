/* Floating pill header, mobile menu, WhatsApp button and footer. */
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Instagram, Mail, MapPin, Menu, MessageCircle, X } from "lucide-react";
import "../../studio.css";
import { A, EMAIL, INSTAGRAM, waLink } from "@/data";
import { ease } from "@/components/sity";

const links = [
  { label: "Projectos", href: "/portfolio" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Contactos", href: "/contact" },
];

export function Header({ onBook }: { onBook: () => void }) {
  const [open, setOpen] = useState(false);
  const [loc] = useLocation();
  useEffect(() => { setOpen(false); }, [loc]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  /* Same-page hash links scroll smoothly; cross-page ones navigate, and Home scrolls to the hash on mount. */
  const go = (href: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (href.startsWith("/#") && loc === "/") {
      e.preventDefault();
      document.getElementById(href.slice(2))?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", href);
    }
  };

  return (
    <>
      <div className="st-hdr-wrap">
        <motion.header className="st-hdr" initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease }}>
          <Link href="/" className="st-hdr-logo" aria-label="Sity Creative Agency — início"><img src={A.logoBlack} alt="Sity Creative Agency" /></Link>
          <nav className="st-nav" aria-label="Navegação principal">
            {links.map(l => <Link key={l.label} href={l.href} onClick={go(l.href)} className={loc === l.href ? "on" : undefined}>{l.label}</Link>)}
          </nav>
          <button className="st-btn st-btn-ink st-hdr-cta" onClick={onBook}>Iniciar um projecto <ArrowUpRight size={16} /></button>
          <button className="st-burger" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </motion.header>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="st-mnav" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            {[{ label: "Início", href: "/" }, ...links].map((l, i) => (
              <motion.div key={l.label} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i + 0.1, ease }}>
                <Link href={l.href} onClick={go(l.href)}><span>0{i + 1}</span>{l.label}</Link>
              </motion.div>
            ))}
            <motion.button className="st-btn st-btn-orange" onClick={() => { setOpen(false); onBook(); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>Iniciar um projecto <ArrowUpRight size={16} /></motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <a className="st-wa" href={waLink()} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp"><MessageCircle size={22} /></a>
    </>
  );
}

export function Footer() {
  return (
    <footer className="st-ftr">
      <div className="st-wrap st-ftr-grid">
        <div className="st-ftr-brand">
          <img src={A.logoColor} alt="Sity Creative Agency" />
          <p>Corporate But Social.</p>
          <p className="st-serif">From Mozambique to the World.</p>
        </div>
        <ul aria-label="Navegação">
          <li><Link href="/">Início</Link></li>
          {links.map(l => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}
        </ul>
        <ul aria-label="Contactos">
          <li><span><MapPin size={14} /> Maputo, Moçambique</span></li>
          <li><a href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram size={14} /> Instagram</a></li>
          <li><a href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={14} /> WhatsApp</a></li>
          <li><a href={`mailto:${EMAIL}`}><Mail size={14} /> Email</a></li>
        </ul>
      </div>
      <div className="st-wrap st-ftr-bot">
        <span>© {new Date().getFullYear()} Sity Creative Agency</span>
        <span className="st-ftr-legal"><Link href="/privacidade">Privacidade</Link><Link href="/cookies">Cookies</Link><Link href="/termos">Termos</Link></span>
      </div>
    </footer>
  );
}
