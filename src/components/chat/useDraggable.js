import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const STORAGE_KEY = "chat-bubble";
const CORNER = { side: "right", bottom: 0 };
const DRAG_START = 6; // Smaller movements still count as a tap
const CORNER_ZONE = 130; // Low on the right it settles in the corner, so it never covers the back-to-top cat
const STEP = 60;

function savedPlace() {
  try {
    const { side, bottom } = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (["left", "right"].includes(side) && Number.isFinite(bottom)) return { side, bottom };
  } catch { /* Nothing saved, or storage is blocked */ }
  return CORNER;
}

/**
 * Lets the visitor hold and drag a floating button. It glides to the nearest side and stays there on the next visit.
 * Arrow keys move it too. CSS keeps it on the screen, whatever the saved height is.
 */
export function useDraggable(ref) {
  const [place, setPlace] = useState(savedPlace);
  const drag = useRef(null);
  const dragged = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("chat-moved", place.side === "left" || place.bottom > 0);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(place)); } catch { /* Storage is blocked */ }
  }, [place]);

  const moveTo = (side, bottom) => {
    const button = ref.current;
    const from = button.getBoundingClientRect();
    const highest = window.innerHeight - from.height;
    const height = Math.min(Math.max(bottom, 0), highest);
    flushSync(() => setPlace({ side, bottom: side === "right" && height < CORNER_ZONE ? 0 : height }));
    button.style.translate = "";
    const to = button.getBoundingClientRect();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    button.animate(
      { translate: [`${from.left - to.left}px ${from.top - to.top}px`, "0px 0px"] },
      { duration: 450, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  };

  const endDrag = () => {
    if (drag.current && dragged.current) {
      const box = ref.current.getBoundingClientRect();
      ref.current.classList.remove("dragging");
      moveTo(box.left + box.width / 2 < window.innerWidth / 2 ? "left" : "right", window.innerHeight - box.bottom);
    }
    drag.current = null;
  };

  const handlers = {
    onPointerDown: (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      dragged.current = false;
      drag.current = { x: e.clientX, y: e.clientY, box: ref.current.getBoundingClientRect() };
      ref.current.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e) => {
      if (!drag.current) return;
      const { x, y, box } = drag.current;
      const dx = e.clientX - x;
      const dy = e.clientY - y;
      if (!dragged.current && Math.hypot(dx, dy) < DRAG_START) return;
      dragged.current = true;
      ref.current.classList.add("dragging");
      const left = Math.min(Math.max(dx, -box.left), window.innerWidth - box.right);
      const top = Math.min(Math.max(dy, -box.top), window.innerHeight - box.bottom);
      ref.current.style.translate = `${left}px ${top}px`;
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    // Letting go after a drag also counts as a click: ignore that one
    onClickCapture: (e) => {
      if (dragged.current) e.stopPropagation();
      dragged.current = false;
    },
    onKeyDown: (e) => {
      const { side } = place;
      const bottom = window.innerHeight - ref.current.getBoundingClientRect().bottom;
      const moves = {
        ArrowLeft: ["left", bottom],
        ArrowRight: ["right", bottom],
        ArrowUp: [side, Math.max(bottom + STEP, side === "right" ? CORNER_ZONE : 0)],
        ArrowDown: [side, bottom - STEP],
      };
      if (!moves[e.key]) return;
      e.preventDefault();
      moveTo(...moves[e.key]);
    },
  };

  return { handlers, className: `on-${place.side}`, style: { "--y": `${place.bottom}px` } };
}
