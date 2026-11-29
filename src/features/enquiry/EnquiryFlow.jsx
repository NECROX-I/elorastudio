import { useEffect, useId, useRef, useState } from "react";
import Icon from "../../components/Icon";
import { BUDGETS, FORM_ENDPOINT, SITE, TIMELINES, waLink } from "../../config/site";
import { SERVICES } from "../../data/services";
import { SOLUTIONS } from "../../data/solutions";
import { tap } from "../../lib/share";
import { composeBrief, mailLink } from "./compose";
import { NOT_SURE } from "./store";

// The project brief in three short steps: what you need, timing and budget, where to reply.
// It is used twice: inside the bottom sheet (variant "sheet") and on /contact (variant "page").
// Sends to /api/contact (an email to the studio) or, if the visitor prefers, opens WhatsApp with the brief already written.
// A half-finished brief is kept for the length of the browser tab, so closing the sheet by accident loses nothing.

const SERVICE_OPTIONS = SERVICES.map((s) => s.title);
const SOLUTION_OPTIONS = SOLUTIONS.map((s) => s.title);
const OPTIONS = [...SERVICE_OPTIONS, ...SOLUTION_OPTIONS];
const MAX_PICKS = 4;
const KEY = "elora:brief";
const EMPTY = { picks: [], timeline: "", budget: "", name: "", email: "", phone: "", message: "" };

const RULES = {
  name: (v) => (v.trim() ? "" : "Enter your name."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter an email address like name@example.com."),
  message: (v) => (v.trim() ? "" : "Tell us a little about the project."),
};

const read = () => {
  try {
    return JSON.parse(window.sessionStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
};
const write = (d) => {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    /* storage can be blocked: the brief just isn't remembered */
  }
};

function Chip({ on, disabled, onClick, children }) {
  return (
    <button type="button" className={`chip${on ? " on" : ""}`} aria-pressed={on} aria-disabled={disabled || undefined} onClick={disabled ? undefined : onClick}>
      {on && <Icon name="check" size={16} />}
      {children}
    </button>
  );
}

export default function EnquiryFlow({ topic = null, variant = "page", onClose }) {
  const uid = useId();
  const form = useRef(null);
  const head = useRef(null);
  const mounted = useRef(false);

  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [hp, setHp] = useState(""); // honeypot: real visitors never see or fill it

  const [data, setData] = useState(() => {
    const d = { ...EMPTY, ...read() };
    d.picks = (Array.isArray(d.picks) ? d.picks : []).filter((p) => OPTIONS.includes(p));
    if (topic && OPTIONS.includes(topic)) d.picks = [topic, ...d.picks.filter((p) => p !== topic)].slice(0, MAX_PICKS);
    return d;
  });
  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));
  const full = data.picks.length >= MAX_PICKS;

  useEffect(() => write(data), [data]);

  // A button elsewhere on the Contact page asked for a topic.
  useEffect(() => {
    const on = (e) => {
      const t = e.detail;
      if (t && OPTIONS.includes(t)) setData((d) => ({ ...d, picks: [t, ...d.picks.filter((p) => p !== t)].slice(0, MAX_PICKS) }));
    };
    window.addEventListener("elora:topic", on);
    return () => window.removeEventListener("elora:topic", on);
  }, []);

  // Move focus to the new step's heading so keyboard and screen-reader users land in the right place.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    head.current?.focus({ preventScroll: true });
    head.current?.scrollIntoView({ block: "nearest" });
  }, [step, done]);

  const toggle = (opt) =>
    set("picks", data.picks.includes(opt) ? data.picks.filter((p) => p !== opt) : full ? data.picks : [...data.picks, opt]);
  const pickOne = (k, v) => set(k, data[k] === v ? "" : v);

  const check = (k, v) => {
    const msg = RULES[k](v);
    setErrors((e) => ({ ...e, [k]: msg }));
    return msg;
  };
  const field = (k) => ({
    id: `${uid}${k}`,
    name: k,
    value: data[k],
    "aria-invalid": errors[k] ? "true" : undefined,
    "aria-describedby": errors[k] ? `${uid}${k}-e` : undefined,
    onChange: (e) => {
      set(k, e.target.value);
      if (errors[k]) check(k, e.target.value);
    },
    onBlur: (e) => RULES[k] && e.target.value && check(k, e.target.value),
  });
  const err = (k) =>
    errors[k] && (
      <span className="field__err" id={`${uid}${k}-e`}>
        {errors[k]}
      </span>
    );

  async function send(e) {
    e.preventDefault();
    if (step < 2) {
      // Enter pressed before the last step: carry on to the next step instead of "sending" a brief with no details yet.
      setStep(step + 1);
      return;
    }
    const bad = Object.keys(RULES).filter((k) => check(k, data[k]));
    if (bad.length) {
      form.current?.elements[bad[0]]?.focus();
      setStatus({ type: "err", msg: "Check the highlighted fields." });
      return;
    }
    setBusy(true);
    setStatus({ type: "", msg: "Sending…" });
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 15000);
    try {
      const r = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctl.signal,
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          phone: data.phone.trim(),
          service: data.picks.length ? data.picks.join(" + ") : NOT_SURE,
          timeline: data.timeline,
          budget: data.budget,
          message: data.message.trim(),
          source: variant,
          _gotcha: hp,
        }),
      });
      if (!r.ok) {
        const info = await r.json().catch(() => ({}));
        console.error("Form error:", r.status, info);
        throw Object.assign(new Error("send failed"), { code: info.code });
      }
      write(EMPTY);
      setStatus({ type: "", msg: "" });
      setDone(true);
    } catch (err) {
      console.error(err);
      setStatus({
        type: "err",
        msg:
          err.code === "rate_limited"
            ? "You've sent a few briefs already. Please wait a few minutes, or use WhatsApp or your email app below. Your brief is kept."
            : "We couldn't send that just now. Your brief is kept: use WhatsApp or your email app below.",
      });
    } finally {
      clearTimeout(t);
      setBusy(false);
    }
  }

  function again() {
    setData(EMPTY);
    setErrors({});
    setStep(0);
    setDone(false);
  }

  const wa = waLink(composeBrief(data));
  const mail = mailLink(data);

  if (done) {
    return (
      <div className={`flow flow--${variant} sent`}>
        <span className="sent__arch">
          <Icon name="check" size={30} />
        </span>
        <h3 ref={head} tabIndex={-1} className="flow__h">
          Brief sent
        </h3>
        <p>Thank you. We'll reply by email{SITE.replyTime ? ` ${SITE.replyTime.toLowerCase()}` : " shortly"}.</p>
        <div className="stack">
          <a className="btn" href={waLink(`Hi ${SITE.name}, I just sent a brief by email.`)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={19} /> Message us on WhatsApp too
          </a>
          <button type="button" className="btn btn--ghost" onClick={variant === "sheet" ? onClose : again}>
            {variant === "sheet" ? "Close" : "Send another brief"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form ref={form} className={`flow flow--${variant}`} noValidate onSubmit={send}>
      <ol className="flow__prog" aria-label="Progress">
        {["What you need", "Timing and budget", "Your details"].map((s, i) => (
          <li key={s} className={i < step ? "done" : i === step ? "now" : ""} aria-current={i === step ? "step" : undefined}>
            <span className="vh">
              Step {i + 1} of 3: {s}
            </span>
          </li>
        ))}
      </ol>

      <input type="text" name="_gotcha" value={hp} onChange={(e) => setHp(e.target.value)} tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />

      {step === 0 && (
        <div className="flow__step">
          <h3 ref={head} tabIndex={-1} className="flow__h">
            What do you need?
          </h3>
          <p className="flow__hint" aria-live="polite">
            {full ? `That's ${MAX_PICKS}. Untick one to pick another.` : `Pick up to ${MAX_PICKS}. One is fine.`}
          </p>
          <fieldset className="chips">
            <legend>Services</legend>
            <div>
              {SERVICE_OPTIONS.map((o) => (
                <Chip key={o} on={data.picks.includes(o)} disabled={full && !data.picks.includes(o)} onClick={() => (tap(), toggle(o))}>
                  {o}
                </Chip>
              ))}
            </div>
          </fieldset>
          <fieldset className="chips">
            <legend>Goals</legend>
            <div>
              {SOLUTION_OPTIONS.map((o) => (
                <Chip key={o} on={data.picks.includes(o)} disabled={full && !data.picks.includes(o)} onClick={() => (tap(), toggle(o))}>
                  {o}
                </Chip>
              ))}
              <Chip on={data.picks.length === 0} onClick={() => set("picks", [])}>
                {NOT_SURE}
              </Chip>
            </div>
          </fieldset>
        </div>
      )}

      {step === 1 && (
        <div className="flow__step">
          <h3 ref={head} tabIndex={-1} className="flow__h">
            When, and roughly how much?
          </h3>
          <p className="flow__hint">Both are optional. They help us suggest the simplest route.</p>
          {TIMELINES.length > 0 && (
            <fieldset className="chips">
              <legend>Timeline</legend>
              <div>
                {TIMELINES.map((o) => (
                  <Chip key={o} on={data.timeline === o} onClick={() => (tap(), pickOne("timeline", o))}>
                    {o}
                  </Chip>
                ))}
              </div>
            </fieldset>
          )}
          {BUDGETS.length > 0 && (
            <fieldset className="chips">
              <legend>Budget</legend>
              <div>
                {BUDGETS.map((o) => (
                  <Chip key={o} on={data.budget === o} onClick={() => (tap(), pickOne("budget", o))}>
                    {o}
                  </Chip>
                ))}
              </div>
            </fieldset>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="flow__step">
          <h3 ref={head} tabIndex={-1} className="flow__h">
            Where should we reply?
          </h3>
          <label className="field" htmlFor={`${uid}name`}>
            <span>Name</span>
            <input {...field("name")} required maxLength={100} autoComplete="name" autoCapitalize="words" enterKeyHint="next" />
            {err("name")}
          </label>
          <label className="field" htmlFor={`${uid}email`}>
            <span>Email</span>
            <input {...field("email")} type="email" required maxLength={200} autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck="false" enterKeyHint="next" />
            {err("email")}
          </label>
          <label className="field" htmlFor={`${uid}phone`}>
            <span>WhatsApp number, optional</span>
            <input {...field("phone")} type="tel" maxLength={30} autoComplete="tel" inputMode="tel" enterKeyHint="next" placeholder="+91 …" />
          </label>
          <label className="field" htmlFor={`${uid}message`}>
            <span>Project details</span>
            <textarea {...field("message")} rows="4" required maxLength={5000} placeholder="Your goal, audience and deadline help most." />
            {err("message")}
          </label>
        </div>
      )}

      <div className="flow__foot">
        <p role="status" className={`flow__msg ${status.type}`}>
          {status.msg}
        </p>
        <div className="flow__bar">
          {step > 0 && (
            <button type="button" className="btn btn--ghost" onClick={() => setStep(step - 1)} disabled={busy}>
              Back
            </button>
          )}
          {step < 2 ? (
            <button type="button" className="btn" onClick={() => setStep(step + 1)}>
              Continue
            </button>
          ) : (
            <button type="submit" className="btn" disabled={busy}>
              {busy ? "Sending…" : "Send brief"}
            </button>
          )}
        </div>
      </div>

      {step === 2 && (
        <div className="flow__alt">
          <a className="flow__wa" href={wa} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} /> Send it on WhatsApp instead
          </a>
          <a className="flow__wa" href={mail}>
            <Icon name="mail" size={18} /> Or open your email app
          </a>
        </div>
      )}
    </form>
  );
}
