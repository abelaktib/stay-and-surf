"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { excursionText } from "@/lib/excursionText";

const IMG = (f) => `/photos/excursion/${f}.webp`;
const spring = { type: "spring", stiffness: 260, damping: 32, mass: 0.9 };
const ease = [0.22, 1, 0.36, 1];

/**
 * Galerie de l'excursion : apparition en cascade au défilement, puis visionneuse plein écran
 * avec transition d'élément partagé (la vignette s'agrandit jusqu'à la visionneuse).
 */
// Le composant lit lui-même ses textes : les fonctions ne passent pas du serveur au navigateur
export default function ExcursionGallery({ locale }) {
  const t = excursionText(locale);
  const items = t.gallery;
  const labels = t.galleryLabels;
  const [open, setOpen] = useState(null);
  const reduce = useReducedMotion();

  return (
    <LayoutGroup>
      <motion.ul
        className="exc-gallery"
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={{ show: { transition: { staggerChildren: 0.07 } } }}
      >
        {items.map(([f, alt], i) => (
          <motion.li
            key={f}
            data-reveal=""
            className={i === 0 || i === 3 ? "is-tall" : i >= 6 ? "is-wide" : ""}
            variants={{
              hidden: { opacity: 0, y: 40, scale: 0.96 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease } },
            }}
          >
            <button type="button" className="exc-gallery-btn" onClick={() => setOpen(i)} aria-label={`${labels.view} : ${alt}`}>
              <motion.figure
                layoutId={`exc-photo-${f}`}
                transition={spring}
                style={{ borderRadius: 14, visibility: open === i ? "hidden" : "visible" }}
              >
                <Image src={IMG(f)} alt={alt} fill sizes="(max-width: 760px) 50vw, 25vw" style={{ objectFit: "cover" }} />
                <figcaption>{alt}</figcaption>
              </motion.figure>
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <AnimatePresence>
        {open !== null && <Viewer key="viewer" items={items} start={open} labels={labels} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </LayoutGroup>
  );
}

function Viewer({ items, start, labels, onClose }) {
  const [i, setI] = useState(start);
  const [dir, setDir] = useState(1);
  const box = useRef(null);
  const closeBtn = useRef(null);
  const [f, alt] = items[i];

  const go = useCallback(
    (d) => {
      setDir(d);
      setI((v) => (v + d + items.length) % items.length);
    },
    [items.length]
  );

  useEffect(() => {
    const prev = document.activeElement;
    closeBtn.current?.focus();
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab" && box.current) {
        const btns = [...box.current.querySelectorAll("button")];
        if (e.shiftKey && document.activeElement === btns[0]) {
          e.preventDefault();
          btns.at(-1).focus();
        } else if (!e.shiftKey && document.activeElement === btns.at(-1)) {
          e.preventDefault();
          btns[0].focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
      prev?.focus?.();
    };
  }, [go, onClose]);

  return (
    <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} ref={box}>
      <motion.div
        className="lightbox-bg"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.25 } }}
      />
      <div className="lightbox-inner">
        <motion.div layoutId={`exc-photo-${items[start][0]}`} className="lightbox-photo" style={{ borderRadius: 18 }} transition={spring}>
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={f}
              custom={dir}
              style={{ position: "absolute", inset: 0 }}
              initial={(d) => ({ x: `${d * 12}%`, opacity: 0 })}
              animate={{ x: 0, opacity: 1, transition: { duration: 0.55, ease } }}
              exit={(d) => ({ x: `${d * -12}%`, opacity: 0, transition: { duration: 0.3 } })}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
            >
              <Image src={IMG(f)} alt={alt} fill sizes="(max-width: 900px) 100vw, 70vw" loading="eager" style={{ objectFit: "contain" }} draggable={false} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <motion.div
          className="lightbox-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.2, duration: 0.4 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <div>
            <p className="lightbox-caption">{alt}</p>
          </div>
          <div className="lightbox-ctrl">
            <span aria-live="polite">{labels.count(i + 1, items.length)}</span>
            <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label={labels.prev}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </button>
            <button type="button" className="icon-btn" onClick={() => go(1)} aria-label={labels.next}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </button>
            <button type="button" className="btn btn-light" onClick={onClose} ref={closeBtn}>
              {labels.close}
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
