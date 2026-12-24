import { useCallback, useRef, useState } from "react";
import "./SinglePagePortfolio.css";
import { Loader, PawClicks } from "../components/ui/CatExtras.jsx";
import Lightbox from "../components/ui/Lightbox.jsx";
import { useReveal } from "./useReveal.js";
import Hero from "./sections/Hero.jsx";
import Highlights from "./sections/Highlights.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Experience from "./sections/Experience.jsx";
import Projects from "./sections/Projects.jsx";
import Certificates from "./sections/Certificates.jsx";
import Contact from "./sections/Contact.jsx";

function SinglePagePortfolio() {
  const rootRef = useRef(null);
  const [lightbox, setLightbox] = useState(null);
  const [ready, setReady] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const finishLoading = useCallback(() => setReady(true), []);

  useReveal(rootRef, ready);

  return (
    <main ref={rootRef}>
      {!ready && <Loader onDone={finishLoading} />}
      <Hero />
      <Highlights />
      <About />
      <Skills />
      <Experience onOpen={setLightbox} />
      <Projects onOpen={setLightbox} />
      <Certificates onOpen={setLightbox} />
      <Contact />
      {lightbox && <Lightbox item={lightbox} onClose={() => setLightbox(null)} />}
      <PawClicks />
    </main>
  );
}

export default SinglePagePortfolio;
