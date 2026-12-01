/* Shared visuals for a Work (video or logo-on-gradient) and the case sheet modal. */
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { A, type Work } from "@/data";
import { ease } from "@/components/sity";

/* Image-based work: white logo plate floating on an orange / black / peach gradient. */
export function LogoPlate({ w }: { w: Work }) {
  return (
    <div className={`plate tone-${w.tone}`}>
      <img className="plate-sym" src={A.symbolWhite} alt="" />
      <div className="plate-logo"><img src={w.logo} alt={w.client} loading="lazy" /></div>
    </div>
  );
}

/* Video that only plays while `play` is true (used on hover in the grid). */
export function HoverVideo({ w, play }: { w: Work; play: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    if (play) v.play().catch(() => {}); else { v.pause(); }
  }, [play]);
  return <video ref={ref} className="hv" src={w.video} poster={w.poster} muted loop playsInline preload="none" />;
}

export function CaseSheet({ w, onClose, onBook }: { w: Work; onClose: () => void; onBook: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden"; window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [onClose]);
  return (
    <motion.div className="cs-bg" role="dialog" aria-modal="true" aria-label={w.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="cs" onClick={e => e.stopPropagation()} initial={{ y: 48, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ duration: 0.55, ease }}>
        <button className="cs-x" onClick={onClose} aria-label="Fechar"><X size={20} /></button>
        <div className="cs-media">
          {w.kind === "video"
            ? <video src={w.video} poster={w.poster} autoPlay muted loop playsInline controls />
            : <LogoPlate w={w} />}
        </div>
        <div className="cs-body">
          <p className="st-eyebrow">{w.cat}</p>
          <h2>{w.title}</h2>
          <p className="cs-sum">{w.summary}</p>
          {w.details && <dl>{w.details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          <button className="st-btn st-btn-ink" onClick={() => { onClose(); onBook(); }}>Iniciar um projecto <ArrowUpRight size={16} /></button>
        </div>
      </motion.div>
    </motion.div>
  );
}
