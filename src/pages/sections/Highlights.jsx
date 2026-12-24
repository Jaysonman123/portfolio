import Button from "../../components/ui/Button.jsx";
import Icon from "../../components/ui/Icon.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { coverFor, image } from "../../data/images.js";

const HIGHLIGHTS = [
  {
    category: "AI Assistant",
    label: "Burrito AI Chatbot",
    value: "Live",
    href: "#projects",
    img: coverFor("burrito-welcome"),
    // Shown whole, on the app's own background colour
    style: { objectFit: "contain", background: "#f8fafc" },
  },
  {
    category: "E-Commerce",
    label: "Lilyanz E-Commerce",
    value: "Live",
    href: "#projects",
    img: image("project/lilyanz/images/hardware").full,
    style: { objectPosition: "50% 12%" },
  },
  {
    category: "Leadership",
    label: "Hospital OJT Tech Lead",
    value: "Lead",
    href: "#experience",
    img: image("ojt/IMG20260316092728").full,
    style: { objectPosition: "50% 40%" },
  },
  {
    category: "Competition",
    label: "Python Programmer (CvSU)",
    value: "Top 3",
    href: "#certificates",
    img: image("python_3rd").full,
    style: { objectFit: "contain" },
  },
  {
    category: "Hackathon",
    label: "eGov Hackathon (DevOops)",
    value: "Top 5",
    href: "#certificates",
    img: image("Egov_top_5").full,
    style: { objectPosition: "50% 46%" },
  },
];

export default function Highlights() {
  return (
    <section className="layer theme-dark" aria-labelledby="highlights-title">
      <div className="container">
        <SectionHead id="highlights-title" title="Featured Systems & Milestones" sub="Selected Impact & Recognition">
          <Button href="#projects" icon="right">Explore All Projects</Button>
        </SectionHead>

        <dl className="stats" data-reveal>
          <div className="stats-main">
            <dt>Track Record</dt>
            <dd>10+ Deployed Systems</dd>
            <dd className="stats-note">Production web apps, AI pipelines, and enterprise tools built end-to-end.</dd>
          </div>
          <div><dt>Live Apps</dt><dd>2 Public</dd></div>
          <div><dt>Recognition</dt><dd>Top 3 &amp; 5</dd></div>
        </dl>

        <ul className="picks">
          {HIGHLIGHTS.map(({ category, label, value, href, img, style }) => (
            <li key={label} data-reveal>
              <a href={href} className="pick">
                <span className="pick-img">
                  <img src={img} alt="" loading="lazy" style={style} />
                  <span className="badge">{value}</span>
                  <span className="pick-go"><Icon name="right" /></span>
                </span>
                <strong>{label}</strong>
                <span className="note">{category}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
