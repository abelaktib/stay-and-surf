"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "./Motion";

/**
 * Visite de la maison en vidéo.
 * Le lecteur YouTube (version sans cookies) n'est chargé qu'au clic :
 * aucune donnée envoyée à YouTube avant, et la page reste légère.
 * Pour changer de vidéo, remplacer VIDEO_ID (l'identifiant après /shorts/ ou watch?v=).
 */
export const VIDEO_ID = "quA7e2C5-tY";

export default function VideoTour({ locale }) {
  const [play, setPlay] = useState(false);
  const reduce = useReducedMotion();
  const fr = locale === "fr";
  const t = fr
    ? {
        kicker: "En vidéo",
        title: "Visitez Dar Nejma",
        text: "Faites le tour de la maison en vidéo, comme si vous y étiez.",
        play: "Lire la vidéo de la maison",
        note: "La vidéo est hébergée sur YouTube et se charge seulement quand vous lancez la lecture.",
        frame: "Visite vidéo de Dar Nejma",
      }
    : {
        kicker: "On video",
        title: "Tour Dar Nejma",
        text: "Walk through the house on video, as if you were there.",
        play: "Play the house video",
        note: "The video is hosted on YouTube and only loads when you press play.",
        frame: "Video tour of Dar Nejma",
      };

  return (
    <section className="video-tour" aria-labelledby="video-title">
      <div className="wrap video-grid">
        <Reveal className="video-copy">
          <p className="kicker">{t.kicker}</p>
          <h2 className="h2" id="video-title">{t.title}</h2>
          <p className="lead">{t.text}</p>
          <p className="fine">{t.note}</p>
        </Reveal>
        <Reveal className="video-frame" delay={0.15}>
          {play ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
              title={t.frame}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button type="button" className="video-poster" onClick={() => setPlay(true)} aria-label={t.play}>
              <Image src="/photos/salon-lumiere.webp" alt="" fill sizes="(max-width: 760px) 80vw, 360px" style={{ objectFit: "cover" }} />
              <motion.span
                className="video-play"
                aria-hidden="true"
                animate={reduce ? undefined : { scale: [1, 1.08, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
              </motion.span>
            </button>
          )}
        </Reveal>
      </div>
    </section>
  );
}
