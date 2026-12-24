import { useState } from "react";
import TechIcon from "../../components/TechIcon/TechIcon.jsx";
import FilterBar from "../../components/ui/FilterBar.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { PeekingCat } from "../../components/Cat/Cat.jsx";
import { skillTabs, techStackData } from "../../data/portfolio.js";

export default function Skills() {
  const [filter, setFilter] = useState("All");

  return (
    <section id="skills" className="layer theme-light">
      <div className="container">
        <SectionHead title="Skills & Capabilities" />
        <div className="skill-bar">
          <FilterBar label="Filter skills" tabs={skillTabs} value={filter} onChange={setFilter} />
          <PeekingCat className="skill-cat" />
        </div>

        {/* Every group keeps its place; a filter fades the others (phones hide them) */}
        <div className="skill-grid" data-reveal>
          {techStackData.map((group) => {
            const off = filter !== "All" && group.group !== filter;
            return (
              <article key={group.category} className={`skill-group ${off ? "off" : ""}`} aria-hidden={off || undefined}>
                <h3>{group.category}<span>{group.skills.length} Techs</span></h3>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill.name}><TechIcon iconKey={skill.iconKey} customLabel={skill.name} /></li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
