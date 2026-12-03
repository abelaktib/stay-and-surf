"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/*
 * Briques d'animation Framer Motion réutilisables.
 * - Le contenu reste lisible sans JavaScript : la balise <noscript> de la mise en page
 *   annule l'état caché des éléments marqués `data-reveal`.
 * - Sous « réduire les animations », tout s'affiche directement, sans mouvement.
 */
const ease = [0.22, 1, 0.36, 1];

/** Apparition au défilement (fondu + montée) */
export function Reveal({ children, as = "div", delay = 0, y = 32, className, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) return <Tag className={className} {...rest}>{children}</Tag>;
  return (
    <Tag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Conteneur qui fait apparaître ses enfants <StaggerItem> les uns après les autres */
export function Stagger({ children, as = "div", gap = 0.08, className, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, as = "div", className, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      data-reveal=""
      className={className}
      variants={{
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Arche qui se lève (masque) puis image en léger parallaxe au défilement */
export function ArchReveal({ children, className, delay = 0.15 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);
  return (
    <motion.figure
      ref={ref}
      data-reveal=""
      className={className}
      initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0% round 999px 999px 12px 12px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 12px 12px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1], delay }}
    >
      <motion.div style={{ position: "absolute", inset: "-8% 0", y }}>
        <motion.div
          style={{ position: "absolute", inset: 0 }}
          initial={reduce ? false : { scale: 1.25 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease, delay }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.figure>
  );
}

/** Titre dont chaque ligne monte depuis un masque */
export function LineTitle({ lines, className, as = "h1", delay = 0.1 }) {
  const reduce = useReducedMotion();
  const Tag = as;
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <span key={i} className="line-mask">
          <motion.span
            data-reveal=""
            style={{ display: "block" }}
            initial={reduce ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease, delay: delay + i * 0.1 }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
