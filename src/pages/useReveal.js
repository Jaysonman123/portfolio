import { useGSAP } from "@gsap/react";
import gsap from "gsap";

// Keep animations on real time, so they never drag on slow devices
gsap.ticker.lagSmoothing(0);

/** Hero entrance after the loader, then staggered fade and slide for every [data-reveal] element. */
export function useReveal(rootRef, ready) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!ready) {
          gsap.set(".hero-in", { autoAlpha: 0, y: 28 });
          gsap.set(".hero-figure", { autoAlpha: 0, y: 40 });
          return;
        }
        gsap
          .timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
          .fromTo(".hero-in", { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, stagger: 0.07 })
          .fromTo(".hero-figure", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.1);

        const items = gsap.utils.toArray("[data-reveal]");
        // Opacity only, so keyboard users can still reach items that have not appeared yet
        gsap.set(items, { opacity: 0, y: 20 });
        const observer = new IntersectionObserver(
          (entries) => {
            const seen = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
            if (!seen.length) return;
            seen.forEach((el) => observer.unobserve(el));
            gsap.to(seen, { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: "power2.out", clearProps: "all" });
          }
        );
        items.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
      });
    },
    { scope: rootRef, dependencies: [ready], revertOnUpdate: true }
  );
}
