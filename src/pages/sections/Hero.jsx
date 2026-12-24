import { useState } from "react";
import { SittingCat } from "../../components/Cat/Cat.jsx";
import Button from "../../components/ui/Button.jsx";
import { image } from "../../data/images.js";
import { tickerItems } from "../../data/portfolio.js";

const CAT_LINES = ["Meow. Pet me!", "Purrrr...", "My human writes the code. I sit on it.", "Snacks, then projects."];

export default function Hero() {
  const [line, setLine] = useState(0);

  return (
    <>
      <section id="hero" className="hero theme-light">
        <div className="container hero-grid">
          <div>
            <p className="status hero-in">Available for Full-Stack & Software Roles</p>
            <h1 className="hero-title">
              <span className="hero-in">Mark Jayson</span>{" "}
              <span className="hero-in">Alicman</span>
            </h1>
            <p className="hero-role hero-in">Programmer · Full-Stack Web Developer · Software Engineer</p>
            <p className="hero-bio hero-in">
              I specialize in engineering robust software systems, intuitive web applications, and computer vision
              solutions. Passionate about clean architecture, high-performance code, and solving real-world challenges.
            </p>
            <div className="actions hero-in">
              <Button variant="primary" href="#projects" icon="right">View Projects</Button>
              <Button href="#experience">Experience & OJT</Button>
              <Button href="#contact">Contact Me</Button>
            </div>
          </div>

          <div className="hero-figure">
            {/* The cat sits on the picture; its speech bubble shows while it is hovered or tapped */}
            <div className="hero-ledge">
              <button
                type="button"
                className="hero-cat"
                onClick={() => setLine((n) => (n + 1) % CAT_LINES.length)}
                aria-label="Pet the cat"
              >
                <SittingCat track />
              </button>
              <p className="hero-bubble" aria-live="polite"><span key={line}>{CAT_LINES[line]}</span></p>
            </div>
            <img className="hero-photo" src={image("profile").full} alt="Mark Jayson Alicman" width="953" height="960" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="strip theme-light" aria-label="Core capabilities">
        <div className="strip-track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {tickerItems.map((item) => <li key={item}>{item}</li>)}
            </ul>
          ))}
        </div>
      </section>
    </>
  );
}
