// components.jsx — shared UI primitives → window
const { useState, useEffect, useRef, useCallback } = React;

// ---- scroll reveal ----
function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal:not(.in)"));
    if (!els.length) return;
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    // Above-the-fold stays visible (never hidden). Only below-fold gets armed to animate in.
    const pending = [];
    els.forEach((e) => {
      if (e.getBoundingClientRect().top >= vh * 0.9) {e.classList.add("armed");pending.push(e);}
    });
    if (!pending.length) return;
    if (!("IntersectionObserver" in window)) {
      pending.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {en.target.classList.add("in");io.unobserve(en.target);}
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    pending.forEach((e) => io.observe(e));
    // safety net — never leave armed content hidden
    setTimeout(() => pending.forEach((e) => e.classList.add("in")), 2600);
    return () => io.disconnect();
  });
}

function Reveal({ children, delay = 0, as: Tag = "div", className = "", ...rest }) {
  const d = delay ? ` d${delay}` : "";
  return <Tag className={`reveal${d} ${className}`} {...rest}>{children}</Tag>;
}

// ---- smooth scroll to id ----
function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

// ---- button ----
function Btn({ variant = "primary", size, children, onClick, type = "button", className = "", ...rest }) {
  const cls = `btn btn-${variant}${size === "lg" ? " btn-lg" : ""} ${className}`;
  return <button type={type} className={cls} onClick={onClick} {...rest}>{children}</button>;
}

// ---- section heading ----
function SectionHead({ kicker, eyebrow, title, lead, center, children }) {
  return (
    <Reveal className={`section-head${center ? " center" : ""}`}>
      {eyebrow && <span className="eyebrow" style={{ fontSize: "27px" }}>{eyebrow}</span>}
      {kicker && <span className="kicker" style={{ fontSize: "10px" }}>{kicker}</span>}
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </Reveal>);

}

// ---- toast ----
function useToast() {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);
  const show = useCallback((msg, type = "ok") => {
    setToast({ msg, type });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 4200);
  }, []);
  const node = toast ?
  <div className={`toast show ${toast.type === "err" ? "err" : ""}`} role="status" aria-live="polite">{toast.msg}</div> :
  null;
  return [show, node];
}

// ---- drifting petals (decorative) ----
function Petal({ style }) {
  return (
    <span className="petal" style={style} aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M12 3c5 2 8 6 7 11-4 1-8-1-9-5s.5-4 2-6Z" fill="#FBC0C7" opacity="0.85" /></svg>
    </span>);

}

function Petals({ count = 7 }) {
  const items = useRef(
    Array.from({ length: count }).map((_, i) => ({
      left: `${6 + Math.random() * 88}%`,
      size: 10 + Math.random() * 12,
      dur: 13 + Math.random() * 12,
      delay: -Math.random() * 18
    }))
  ).current;
  return (
    <>
      {items.map((it, i) =>
      <Petal key={i} style={{
        left: it.left, width: it.size, height: it.size,
        animation: `drift ${it.dur}s linear ${it.delay}s infinite`
      }} />
      )}
    </>);

}

Object.assign(window, { useReveal, Reveal, scrollToId, Btn, SectionHead, useToast, Petals });