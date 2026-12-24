import { CatHead, Paw, PeekingCat, WalkingCat } from "../../components/Cat/Cat.jsx";
import Button from "../../components/ui/Button.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { image } from "../../data/images.js";

const BIRTHDATE = new Date(2002, 9, 21);

function ageToday() {
  const now = new Date();
  const hadBirthday = now >= new Date(now.getFullYear(), BIRTHDATE.getMonth(), BIRTHDATE.getDate());
  return now.getFullYear() - BIRTHDATE.getFullYear() - (hadBirthday ? 0 : 1);
}

const FOCUS_AREAS = [
  {
    title: "Full-Stack Systems",
    detail: "End-to-end web platforms built with React, ASP.NET, Laravel, and structured SQL databases.",
    // A cat behind its laptop
    art: <div className="art-laptop"><PeekingCat /><span><Paw /></span></div>,
  },
  {
    title: "AI & Computer Vision",
    detail: "Real-time facial recognition, biometric profiling, and multi-model LLM integrations.",
    // A cat being recognised by a face scanner
    art: <div className="art-scan"><CatHead /><span></span></div>,
  },
  {
    title: "Technical Leadership",
    detail: "Proven Tech Lead & Project Leader guiding engineering teams from architecture to deployment.",
    // A lead cat with its team following
    art: <div className="art-team"><WalkingCat /><WalkingCat /><WalkingCat /></div>,
  },
];

const COURSEWORK = [
  "Software Engineering",
  "Database Architecture",
  "AI & Computer Vision",
  "Network Infrastructure",
];

export default function About() {
  return (
    <section id="about" className="theme-light">
      <div className="layer">
        <div className="container split">
          <figure className="portrait" data-reveal>
            <div><img src={image("profile").full} alt="Mark Jayson Alicman" width="953" height="960" loading="lazy" /></div>
            <figcaption>
              <strong>Mark Jayson Alicman</strong>
              <span className="note">Programmer · Full-Stack Developer · Tech Lead</span>
            </figcaption>
          </figure>

          <div>
            <SectionHead title="About Me" sub="Profile & Background" />
            <h3 className="lead" data-reveal>Crafting Reliable, Purpose-Built Software</h3>
            <div className="prose" data-reveal>
              <p>
                I am a software developer based in <strong>Sabang, Naic, Cavite</strong>. My work spans
                responsive modern web applications, enterprise database systems, and artificial intelligence algorithms
                including real-time facial recognition.
              </p>
              <p>
                I have led development teams through demanding real-world environments, serving as{" "}
                <strong>Tech Lead &amp; Head Developer</strong> during my hospital internship and{" "}
                <strong>Project Leader</strong> for our native Python incident biometric system.
              </p>
            </div>

            <dl className="facts" data-reveal>
              <div><dt>Location</dt><dd>Sabang, Naic, Cavite, Philippines</dd></div>
              <div><dt>Age &amp; Birthdate</dt><dd>{ageToday()} Years Old (October 21, 2002)</dd></div>
              <div><dt>Primary Focus</dt><dd>Full-Stack Web &amp; AI Systems</dd></div>
              <div><dt>Leadership</dt><dd>Hospital OJT Tech Lead · Capstone Lead</dd></div>
            </dl>

            <div className="actions" data-reveal>
              <Button variant="primary" href="#contact" icon="right">Get in Touch</Button>
              <Button href="#projects">View Work</Button>
              <p className="status">Available for Software &amp; Full-Stack Roles</p>
            </div>
          </div>
        </div>
      </div>

      <div className="layer">
        <ul className="container focus-areas">
          {FOCUS_AREAS.map(({ title, detail, art }) => (
            <li key={title} className="cat-hover" data-reveal>
              <div className="focus-art" aria-hidden="true">{art}</div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="layer theme-dark">
        <div className="container split split-flip">
          <div>
            <SectionHead title="Education" sub="Academic Foundation" />
            <h3 className="degree" data-reveal>Bachelor of Science in Information Technology</h3>
            <div className="prose" data-reveal>
              <p>Cavite State University (CvSU) — Trece Martires Campus</p>
              <p>Batch 2025–2026</p>
            </div>
            <ul className="coursework" aria-label="Core academic focus" data-reveal>
              {COURSEWORK.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <img className="education-photo" src={image("bg2").full} alt="Following an ASP.NET lesson at a computer" loading="lazy" data-reveal />
        </div>
      </div>
    </section>
  );
}
