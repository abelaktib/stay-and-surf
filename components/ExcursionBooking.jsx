"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { EXCURSION, excursionQuote } from "@/lib/excursion";
import { excursionText } from "@/lib/excursionText";
import { LIMITS } from "@/lib/booking";
import { offersText } from "@/lib/offersText";
import { Pill } from "./Stickers";
import { SITE } from "@/lib/config";

const SHOWN = 8;

function Stepper({ id, label, value, min, max, onChange, lessLabel, moreLabel }) {
  return (
    <div className="stepper">
      <div>
        <span className="stepper-label" id={id}>{label}</span>
        <output aria-labelledby={id} aria-live="polite">{value}</output>
      </div>
      <div className="stepper-ctrl">
        <button type="button" className="icon-btn" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={lessLabel}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
        <button type="button" className="icon-btn" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={moreLabel}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10M7 2v10" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
      </div>
    </div>
  );
}

/** Réservation de l'excursion : choix du samedi, participants, options, coordonnées, paiement Stripe. */
export default function ExcursionBooking({ locale }) {
  const t = excursionText(locale);
  const b = t.book;
  const [status, setStatus] = useState("loading");
  const [dates, setDates] = useState([]);
  const [all, setAll] = useState(false);
  const [date, setDate] = useState(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [babies, setBabies] = useState(0);
  const [options, setOptions] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", website: "" });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [canceled, setCanceled] = useState(false);
  const errorRef = useRef(null);
  const reduce = useReducedMotion();

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const r = await fetch("/api/excursion/availability", { cache: "no-store" });
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      if (!Array.isArray(j.dates)) throw new Error("format");
      setDates(j.dates);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
    if (new URLSearchParams(location.search).get("annule")) setCanceled(true);
    const onShow = (e) => e.persisted && setSending(false);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, [load]);

  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  const fmt = (iso, opts) => new Date(iso + "T00:00:00Z").toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", { timeZone: "UTC", ...opts });
  const current = dates.find((d) => d.date === date);
  const left = current ? current.left : EXCURSION.maxPerBooking;
  const cap = Math.min(EXCURSION.maxPerBooking, left);
  const q = excursionQuote(adults, children, babies);
  const tooMany = date && q.people > cap;
  // Le minimum porte sur les participants payants (les moins de 3 ans sont gratuits)
  const tooFew = adults + children < EXCURSION.minPeople;
  const shown = all ? dates : dates.slice(0, SHOWN);
  const wa = SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}` : null;

  const toggle = (o) => setOptions((list) => (list.includes(o) ? list.filter((x) => x !== o) : [...list, o]));

  async function submit(e) {
    e.preventDefault();
    if (!date || sending) return;
    setSending(true);
    setError(null);
    try {
      const r = await fetch("/api/excursion/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, adults, children, babies, options, locale, ...form }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.url) {
        window.location.href = j.url;
        return;
      }
      setError(j.error || "generic");
      if (["full", "seats", "closed"].includes(j.error)) load();
    } catch {
      setError("generic");
    }
    setSending(false);
  }

  return (
    <>
      {canceled && <div className="notice" role="status">{b.canceled}</div>}
      <div className="book-grid">
        <div className="panel">
          <h3 className="exc-step">{b.date}</h3>
          {status === "error" && (
            <div className="notice error cal-error" role="alert">
              <span>{b.loadError}</span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={load}>{b.retry}</button>
            </div>
          )}
          {status === "loading" && <div className="cal-skeleton exc-skeleton" aria-hidden="true" />}
          {status === "ready" && (
            <>
              <LayoutGroup id="exc-dates">
              <motion.div
                className="exc-dates"
                role="radiogroup"
                aria-label={b.date}
                initial={reduce ? false : "hidden"}
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.04 } } }}
              >
                {shown.map((d) => {
                  const off = d.closed || d.left === 0;
                  const on = d.date === date;
                  return (
                    <motion.button
                      key={d.date}
                      variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                      whileTap={off || reduce ? undefined : { scale: 0.96 }}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      data-d={d.date}
                      className={`exc-date ${on ? "is-on" : ""}`}
                      disabled={off}
                      onClick={() => {
                        setDate(d.date);
                        setError(null);
                      }}
                    >
                      {on && <motion.span layoutId="exc-date-pill" className="exc-date-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} aria-hidden="true" />}
                      <span className="exc-date-day">{fmt(d.date, { weekday: "short", day: "numeric", month: "short" })}</span>
                      <span className="exc-date-left">{d.closed ? b.closed : d.left === 0 ? b.full : b.left(d.left)}{!d.souk && !d.closed && d.left > 0 ? ` · ${b.noSouk}` : ""}</span>
                    </motion.button>
                  );
                })}
              </motion.div>
              </LayoutGroup>
              {!all && dates.length > SHOWN && (
                <button type="button" className="text-link" onClick={() => setAll(true)}>{b.more}</button>
              )}
            </>
          )}

          <h3 className="exc-step">{t.optionsTitle}</h3>
          <p className="fine">{t.optionsLead}</p>
          <fieldset className="exc-options">
            <legend className="sr-only">{t.optionsTitle}</legend>
            {EXCURSION.options.map((o) => (
              <label key={o} className="exc-option">
                <input type="checkbox" checked={options.includes(o)} onChange={() => toggle(o)} />
                <span>{t.options[o]}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <aside className="panel summary" aria-labelledby="exc-summary">
          <h3 id="exc-summary">{b.summary}</h3>
          <p className="exc-chosen">{date ? fmt(date, { weekday: "long", day: "numeric", month: "long" }) : b.pick}</p>
          <Stepper id="exc-adults" label={b.adults} value={adults} min={1} max={cap - children - babies} onChange={setAdults} lessLabel={b.less(b.adultWord)} moreLabel={b.moreOne(b.adultWord)} />
          <Stepper id="exc-children" label={b.children} value={children} min={0} max={cap - adults - babies} onChange={setChildren} lessLabel={b.less(b.childWord)} moreLabel={b.moreOne(b.childWord)} />
          <Stepper id="exc-babies" label={b.babies} value={babies} min={0} max={cap - adults - children} onChange={setBabies} lessLabel={b.less(b.babyWord)} moreLabel={b.moreOne(b.babyWord)} />

          <dl className="lines" aria-live="polite">
            <div>
              <dt>{b.adults} × {adults}</dt>
              <dd>{adults * EXCURSION.priceAdult} €</dd>
            </div>
            {children > 0 && (
              <div>
                <dt>{b.children} × {children}</dt>
                <dd>{children * EXCURSION.priceChild} €</dd>
              </div>
            )}
            {babies > 0 && (
              <div>
                <dt>{b.babies} × {babies}</dt>
                <dd>0 €</dd>
              </div>
            )}
            <div className="total">
              <dt>{b.total}</dt>
              <dd className="exc-total">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={q.total}
                    initial={reduce ? false : { y: "-60%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduce ? undefined : { y: "60%", opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: "inline-block" }}
                  >
                    {q.total} €
                  </motion.span>
                </AnimatePresence>
              </dd>
            </div>
          </dl>
          {tooFew && <p className="fine">{b.errors.minPeople}</p>}
          {tooMany && <p className="fine">{b.errors.seats}</p>}

          <form className="form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="ex-name">{b.name}</label>
              <input id="ex-name" name="name" required minLength={2} maxLength={LIMITS.name} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="ex-email">{b.email}</label>
              <input id="ex-email" name="email" type="email" inputMode="email" required maxLength={LIMITS.email} autoComplete="email" spellCheck={false} autoCapitalize="none" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="ex-phone">{b.phone}</label>
              <input id="ex-phone" aria-describedby="ex-phone-hint" name="phone" type="tel" inputMode="tel" required maxLength={LIMITS.phone} autoComplete="tel" placeholder="+212 6 12 34 56 78" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <span className="field-hint" id="ex-phone-hint">{b.phoneHint}</span>
            </div>
            <div className="field">
              <label htmlFor="ex-msg">{b.message}</label>
              <textarea id="ex-msg" name="message" rows={2} maxLength={LIMITS.message} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <div className="hp" aria-hidden="true">
              <label htmlFor="ex-website">Website</label>
              <input id="ex-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            </div>
            {error && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="notice error"
                role="alert"
                tabIndex={-1}
                ref={errorRef}
              >
                {b.errors[error] || b.errors.generic}{" "}
                {wa && ["payments_off", "maxPeople", "sync"].includes(error) && <a href={wa}>WhatsApp</a>}
              </motion.div>
            )}
            <button className="btn" type="submit" disabled={!date || sending || tooFew || tooMany} aria-busy={sending}>
              {sending && <span className="spinner" aria-hidden="true" />}
              {sending ? b.paying : b.pay(q.total)}
            </button>
            <ul className="trust-pills">
                      {offersText(locale).tripTrust.map(([icon, label]) => (
                        <li key={label}>
                          <Pill icon={icon} tone="soft">{label}</Pill>
                        </li>
                      ))}
                    </ul>
                    <p className="fine">{b.secure}</p>
          </form>
          {wa && (
            <p className="fine" style={{ marginTop: 16 }}>
              <a href={wa} target="_blank" rel="noopener noreferrer">{b.whatsapp}</a>
            </p>
          )}
        </aside>
      </div>
    </>
  );
}
