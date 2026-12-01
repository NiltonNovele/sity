/* Cinematic video / image carousel on an orange gradient stage.
   - Active slide autoplays muted (video) or holds for 5.5s (image); then advances.
   - Neighbours peek in, dimmed. Click a neighbour to go to it, click the active slide to open its case.
   - Pauses off-screen, with reduced motion, or via the pause button. Only slides within ±1 of the active one load video. */
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { A, type Work } from "@/data";
import { LogoPlate } from "./Media";

const HOLD = 5500;

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(1100);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el); setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

export function VideoCarousel({ items, onOpen }: { items: Work[]; onOpen: (w: Work) => void }) {
  const total = items.length;
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [vpRef, w] = useWidth();
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { margin: "-20% 0px" });
  const reduced = useReducedMotion();
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const started = useRef(0);
  const active = playing && inView && !reduced;

  const go = useCallback((n: number) => { setI(((n % total) + total) % total); setProgress(0); started.current = performance.now(); }, [total]);
  const next = useCallback(() => go(i + 1), [go, i]);
  const prev = useCallback(() => go(i - 1), [go, i]);

  /* a newly active video always starts from the beginning */
  useEffect(() => { const v = videos.current[i]; if (v) v.currentTime = 0; }, [i]);

  /* play the active video, pause the rest */
  useEffect(() => {
    videos.current.forEach((v, idx) => {
      if (!v) return;
      if (idx === i && active) v.play().catch(() => {}); else v.pause();
    });
  }, [i, active]);

  /* single ticker: progress + auto-advance */
  useEffect(() => {
    if (!active) return;
    started.current = performance.now() - progress * HOLD;
    const id = window.setInterval(() => {
      const v = videos.current[i];
      const p = items[i].kind === "video" && v && v.duration ? v.currentTime / v.duration : (performance.now() - started.current) / HOLD;
      if (p >= 0.995 || (v && v.ended)) { go(i + 1); } else setProgress(p);
    }, 120);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, i, items, go]);

  const slideW = w < 640 ? w * 0.86 : w < 1000 ? w * 0.76 : Math.min(w * 0.62, 940);
  const gap = w < 640 ? 14 : 28;
  const x = (w - slideW) / 2 - i * (slideW + gap);
  const cur = items[i];

  return (
    <div className="cv" ref={stageRef} role="region" aria-roledescription="carousel" aria-label="Projectos em vídeo" tabIndex={0}
      onKeyDown={e => { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); }}>
      <div className="cv-bg" aria-hidden><div className="cv-light" /><div className="cv-ripple" /></div>

      <div className="cv-top">
        <span className="cv-count"><b>{String(i + 1).padStart(2, "0")}</b><i>/ {String(total).padStart(2, "0")}</i></span>
        <div className="cv-ctrl">
          <button onClick={() => setPlaying(p => !p)} aria-label={playing ? "Pausar" : "Reproduzir"}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
          <button onClick={prev} aria-label="Anterior"><ArrowLeft size={18} /></button>
          <button onClick={next} aria-label="Seguinte"><ArrowRight size={18} /></button>
        </div>
      </div>

      <motion.div className="cv-vp" ref={vpRef} onPanEnd={(_, info) => { if (info.offset.x < -50 || info.velocity.x < -350) next(); else if (info.offset.x > 50 || info.velocity.x > 350) prev(); }}>
        <motion.div className="cv-track" style={{ gap }} animate={{ x }} transition={{ type: "spring", stiffness: 120, damping: 26, mass: 0.9 }}>
          {items.map((it, idx) => {
            const near = Math.abs(idx - i) <= 1;
            const on = idx === i;
            return (
              <motion.article key={it.slug} className={on ? "cv-slide on" : "cv-slide"} style={{ width: slideW }}
                animate={{ scale: on ? 1 : 0.86, opacity: on ? 1 : 0.5 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden={!on} aria-label={`${idx + 1} de ${total}: ${it.title}`}
                onClick={() => (on ? onOpen(it) : go(idx))}>
                <div className="cv-frame">
                  {it.kind === "video" ? (
                    <>
                      <img className="cv-poster" src={it.poster} alt="" loading={near ? "eager" : "lazy"} />
                      {near && <video ref={el => { videos.current[idx] = el; }} className="cv-video" src={it.video} poster={it.poster} muted playsInline preload={on ? "auto" : "metadata"} />}
                    </>
                  ) : <LogoPlate w={it} />}
                  <span className="cv-open" aria-hidden><ArrowUpRight size={18} /></span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </motion.div>

      <div className="cv-foot">
        <div className="cv-label" aria-live="polite">
          <motion.div key={cur.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <span className="cv-cat">{cur.cat}</span>
            <h3>{cur.title}</h3>
          </motion.div>
        </div>
        <div className="cv-bars" role="tablist" aria-label="Seleccionar projecto">
          {items.map((it, idx) => (
            <button key={it.slug} role="tab" aria-selected={idx === i} aria-label={it.title} className={idx === i ? "cv-bar on" : "cv-bar"} onClick={() => go(idx)}>
              <span style={{ width: idx === i ? `${Math.min(progress, 1) * 100}%` : idx < i ? "100%" : "0%" }} />
            </button>
          ))}
        </div>
      </div>
      <img className="cv-mark" src={A.symbolWhite} alt="" />
    </div>
  );
}
