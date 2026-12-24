import { useState } from "react";
import Button from "../../components/ui/Button.jsx";
import FilterBar from "../../components/ui/FilterBar.jsx";
import Icon from "../../components/ui/Icon.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { coverFor, imagesIn } from "../../data/images.js";
import { folderMapping, projectsData, projectTabs } from "../../data/portfolio.js";

const projects = projectsData.map((project) => {
  const folder = folderMapping[project.id];
  const images = imagesIn(`project/${folder}/images`);
  return { ...project, images, cover: coverFor(folder) };
});

function matches(project, filter) {
  if (filter === "All") return true;
  if (filter === "Live") return project.isLive;
  return project.category === filter;
}

function ProjectCard({ project, wide, onOpen }) {
  const open = () =>
    onOpen({
      title: project.title,
      tag: project.tag,
      description: project.description,
      liveUrl: project.liveUrl,
      images: project.images,
    });

  return (
    <article className={`card project ${wide ? "wide" : ""}`} data-reveal>
      <button type="button" className="photo" onClick={open} aria-label={`Open gallery: ${project.title}`}>
        <img src={project.cover} alt="" loading="lazy" />
        <span className="badge"><Icon name="images" size={14} /> {project.images.length}</span>
      </button>
      <div>
        <p className="project-category">
          {project.categoryLabel}
          {project.status && <strong>{project.status}</strong>}
        </p>
        <h3>{project.title}</h3>
        <p className="note">{project.description}</p>
      </div>
      <div className="project-facts">
        <p>{project.metrics}</p>
        <ul aria-label="Technologies">
          {project.tag.split(" · ").map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
      <div className="actions">
        {project.liveUrl && <Button variant="primary" small href={project.liveUrl} icon="arrow">Live Demo</Button>}
        <Button small icon="right" onClick={open}>View Project</Button>
        {project.sourceUrl && <Button small href={project.sourceUrl} lead="code">Source Code</Button>}
      </div>
    </article>
  );
}

export default function Projects({ onOpen }) {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((project) => matches(project, filter));

  return (
    <section id="projects" className="layer theme-light">
      <div className="container">
        <SectionHead title="Featured Projects">
          <FilterBar label="Filter projects" tabs={projectTabs} value={filter} onChange={setFilter} />
        </SectionHead>
        <div className="project-grid" style={{ "--columns": shown.length === 3 ? 3 : 4 }}>
          {shown.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              wide={project.isFeatured && (filter === "All" || filter === "Live")}
              onOpen={onOpen}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
