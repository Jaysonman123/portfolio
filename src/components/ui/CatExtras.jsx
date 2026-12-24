import { useEffect, useState } from "react";
import { CatHead } from "../Cat/Cat.jsx";
import "./ui.css";

const PAW_PATHS =
  '<svg viewBox="0 0 100 100" fill="currentColor"><ellipse cx="19" cy="46" rx="10" ry="14" transform="rotate(-24 19 46)"/><ellipse cx="38" cy="25" rx="11" ry="16"/><ellipse cx="62" cy="25" rx="11" ry="16"/><ellipse cx="81" cy="46" rx="10" ry="14" transform="rotate(24 81 46)"/><path d="M50 47C64 47 78 64 78 77C78 88 68 91 60 88C53 86 47 86 40 88C32 91 22 88 22 77C22 64 36 47 50 47Z"/></svg>';

/** Loading screen. Purely visual: the page is already rendered underneath. */
export function Loader({ onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const leave = setTimeout(() => setLeaving(true), 1000);
    const done = setTimeout(onDone, 1350);
    return () => { clearTimeout(leave); clearTimeout(done); };
  }, [onDone]);

  return (
    <div className={`loader theme-light ${leaving ? "leaving" : ""}`} role="status" aria-label="Loading">
      <CatHead />
      <span className="loader-line"></span>
    </div>
  );
}

/** Stamps a small paw print wherever the visitor clicks. */
export function PawClicks() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stamp = (e) => {
      const paw = document.createElement("span");
      paw.className = "paw-click";
      paw.setAttribute("aria-hidden", "true");
      paw.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--turn:${Math.random() * 50 - 25}deg`;
      paw.innerHTML = PAW_PATHS;
      paw.addEventListener("animationend", () => paw.remove());
      document.body.append(paw);
    };
    window.addEventListener("click", stamp);
    return () => window.removeEventListener("click", stamp);
  }, []);
  return null;
}
