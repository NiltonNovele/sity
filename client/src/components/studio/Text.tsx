/* Masked word-by-word headline reveal. `em` words render in the editorial serif accent. */
import { motion } from "framer-motion";
import { ease } from "@/components/sity";

export type Word = string | { t: string; em?: boolean };

export function RevealText({ lines, className, delay = 0, inView = false, as = "h2" }: {
  lines: Word[][]; className?: string; delay?: number; inView?: boolean; as?: "h1" | "h2" | "h3" | "p";
}) {
  const Tag = as as any;
  let n = 0;
  return (
    <Tag className={className}>
      {lines.map((line, li) => (
        <span className="rt-line" key={li}>
          {line.map((w, wi) => {
            const word = typeof w === "string" ? w : w.t;
            const em = typeof w !== "string" && w.em;
            const motionProps = inView
              ? { whileInView: { y: 0 }, viewport: { once: true, margin: "0px 0px -12% 0px" } }
              : { animate: { y: 0 } };
            return (
              <span className="rt-mask" key={`${li}-${wi}`}>
                <motion.span className={em ? "rt-em" : undefined} initial={{ y: "115%" }} {...motionProps}
                  transition={{ duration: 0.95, delay: delay + 0.07 * n++, ease }}>{word}&nbsp;</motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

export function Fade({ children, delay = 0, y = 24, className }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </motion.div>
  );
}
