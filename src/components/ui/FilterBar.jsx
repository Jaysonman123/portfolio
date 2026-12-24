import { useLayoutEffect, useRef } from "react";
import "./ui.css";

/** Tabs in one track. The filled pill slides to the chosen tab. */
export default function FilterBar({ label, tabs, value, onChange }) {
  const barRef = useRef(null);

  useLayoutEffect(() => {
    const bar = barRef.current;
    const place = () => {
      const tab = bar.querySelector('[aria-pressed="true"]');
      bar.style.setProperty("--x", `${tab.offsetLeft}px`);
      bar.style.setProperty("--w", `${tab.offsetWidth}px`);
      return tab;
    };
    const tab = place();
    // Bring a half-hidden tab fully into view on narrow screens
    if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2 });
    // Tab widths change when the font loads or the screen is resized
    const observer = new ResizeObserver(place);
    bar.querySelectorAll("button").forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={barRef} className="tabs" role="group" aria-label={label}>
      <span className="tabs-pill" aria-hidden="true"></span>
      {tabs.map((tab) => (
        <button key={tab.id} type="button" className="tab" aria-pressed={value === tab.id} onClick={() => onChange(tab.id)}>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
