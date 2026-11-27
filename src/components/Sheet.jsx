import { useCallback, useEffect, useId, useRef } from "react";
import Icon from "./Icon";

// A bottom sheet built on the browser's own <dialog>. That gives, for free and correctly: the page behind goes inert,
// focus is held inside, Escape closes it, and focus returns to the button that opened it.
// Extras: drag the handle down to dismiss, tap the dark area to dismiss, and it lifts above the on-screen keyboard.
// On desktop it is a centred panel (see .sheet in styles/shell.css).
export default function Sheet({ open, onClose, title, children }) {
  const dlg = useRef(null);
  const drag = useRef(null);
  const timer = useRef(0);
  const id = useId();

  // Animate out, then tell the owner.
  const requestClose = useCallback(() => {
    const d = dlg.current;
    if (!d || !d.open || d.classList.contains("out")) return;
    d.style.transform = "";
    d.classList.add("out");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => onClose(), 190);
  }, [onClose]);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) {
      d.classList.remove("out");
      d.style.transform = "";
      d.showModal();
      document.documentElement.classList.add("lock");
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Keep the sheet above the on-screen keyboard (iPhone does not resize the page when the keyboard opens).
  useEffect(() => {
    const vv = window.visualViewport;
    const d = dlg.current;
    if (!open || !vv || !d) return;
    const fit = () => {
      d.style.setProperty("--kb", `${Math.max(0, window.innerHeight - vv.height - vv.offsetTop)}px`);
      d.style.setProperty("--vvh", `${vv.height}px`);
    };
    fit();
    vv.addEventListener("resize", fit);
    vv.addEventListener("scroll", fit);
    return () => {
      vv.removeEventListener("resize", fit);
      vv.removeEventListener("scroll", fit);
      d.style.removeProperty("--kb");
      d.style.removeProperty("--vvh");
    };
  }, [open]);

  const onDown = (e) => {
    drag.current = { y: e.clientY, t: performance.now(), dy: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
    dlg.current.style.transition = "none";
  };
  const onMove = (e) => {
    const s = drag.current;
    if (!s) return;
    s.dy = Math.max(0, e.clientY - s.y);
    dlg.current.style.transform = `translateY(${s.dy}px)`;
  };
  const onUp = () => {
    const s = drag.current;
    const d = dlg.current;
    if (!s || !d) return;
    drag.current = null;
    d.style.transition = "";
    const speed = s.dy / Math.max(1, performance.now() - s.t);
    if (s.dy > 110 || (s.dy > 30 && speed > 0.6)) requestClose();
    else d.style.transform = "";
  };

  return (
    <dialog
      ref={dlg}
      className="sheet"
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault(); // we close it ourselves, with the slide-out
        requestClose();
      }}
      onClose={() => {
        document.documentElement.classList.remove("lock");
        if (open) onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && requestClose()}
    >
      <div className="sheet__grab" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <span />
      </div>
      <header className="sheet__head">
        <h2 id={id}>{title}</h2>
        <button type="button" className="icon-btn" aria-label="Close" onClick={requestClose}>
          <Icon name="x" size={20} />
        </button>
      </header>
      <div className="sheet__body">{typeof children === "function" ? children(requestClose) : children}</div>
    </dialog>
  );
}
