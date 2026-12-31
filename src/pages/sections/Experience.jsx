import { useState } from "react";
import Button from "../../components/ui/Button.jsx";
import FilterBar from "../../components/ui/FilterBar.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import alicmanEgovPdf from "../../assets/Alicman_Egov.pdf";
import Icon from "../../components/ui/Icon.jsx";
import { coverFor, image, imagesIn } from "../../data/images.js";
import { journey } from "../../data/journey.js";
import { egovPhotos } from "../../data/portfolio.js";

const TABS = [
  { id: "ojt", label: "Hospital OJT" },
  { id: "capstone", label: "Capstone" },
  { id: "achievements", label: "Awards" },
  { id: "journey", label: "Learning Journey" },
];

const JOBS = {
  ojt: {
    role: "Tech Lead & Head Developer",
    title: "GEAMH Hospital Internship",
    subtitle: "Software Engineering & Network Infrastructure",
    period: "Hospital Systems Deployment",
    description:
      "Led the development team in architectural planning, software engineering, end-to-end testing, and operational rollout of vital clinical information systems for GEAMH Hospital. Coordinated directly with hospital department heads to streamline medical workflows and optimize patient throughput.",
    lists: [
      {
        title: "Systems Engineered",
        items: [
          ["Queue Management System:", "Architected real-time patient queue sorting to minimize waiting lobby congestion."],
          ["Human Resource Information System (HRIS):", "Built modules for digital personnel records, attendance, and shift schedules."],
          ["Clearance Management System:", "Automated cross-department sign-offs between pharmacy, laboratory, and finance."],
        ],
      },
      {
        title: "IT Infrastructure & Networking",
        items: [
          ["", "Configured managed switches, multi-subnet routers, and Local Area Network (LAN) routing."],
          ["", "Architected structured network cabling runs and documented physical network topologies."],
          ["", "Diagnosed workstation hardware, system software crashes, and provided on-call hospital tech support."],
        ],
      },
    ],
    galleryTitle: "Field Documentation",
    modalTitle: "GEAMH Hospital OJT Documentation",
    alt: "OJT documentation photo",
    images: imagesIn("ojt"),
  },
  capstone: {
    role: "Project Leader & Main Programmer",
    title: "Incident Profiling with Face Recognition",
    subtitle: "Barangay Sabang, Naic, Cavite · Security Automation",
    period: "Academic Research & Deployment",
    description:
      "Spearheaded the research, software architecture, and full algorithmic implementation of an autonomous incident profiling desktop system built natively in Python. Engineered real-time biometric feature detection to identify individuals from camera feeds and immediately cross-reference local blotter and incident records.",
    lists: [
      {
        title: "Algorithmic & AI Engine",
        items: [
          ["Native Python Execution:", "Built with zero heavy overhead, ensuring ultra-fast local inference."],
          ["Biometric Facial Parsing:", "Real-time spatial feature landmarks extraction and comparison."],
          ["Dynamic Confidence Tuning:", "Calibrated match score thresholds to virtually eliminate false positives."],
        ],
      },
      {
        title: "Incident Intelligence System",
        items: [
          ["Profile Case Linking:", "Automatically links positive biometric hits to open barangay investigation files."],
          ["Hotspot & Timeline Tracking:", "Logs incident locations around Sabang jurisdiction for pattern analysis."],
          ["Officer Audit Dashboard:", "Provides secure administrative queries and PDF exportable incident briefs."],
        ],
      },
    ],
    galleryTitle: "System Interface & Field Photos",
    modalTitle: "Capstone Project Documentation",
    alt: "Capstone project photo",
    images: imagesIn("capstone"),
  },
};

const AWARDS = [
  {
    title: "Top 15 C++ Programming Competition",
    badge: "Finalist · Competitive Programming",
    source: "Cavite State University (CvSU)",
    description:
      "Represented Cavite State University - Trece Martires City Campus university-wide. Successfully secured a place in the prestigious Top 15 finalists and was the sole campus representative to achieve this recognition.",
    image: image("isite_top"),
  },
  {
    title: "Top 3 Python Programmer",
    badge: "Top 3 Award",
    source: "CvSU Trece Martires City Campus",
    description:
      "Distinguished in algorithmic problem-solving, structural code performance, and software development using Python, recognized among all computer science and IT peers.",
    image: image("python_3rd"),
  },
  {
    title: "eGov PH Hackathon 2026\u00a0- Top 5 Finalist",
    badge: "Top 5 Finalist · National Hackathon",
    source: "eGov Philippines · Team DevOops",
    description:
      "Competed in the national eGov PH Hackathon 2026 as Team DevOops and achieved Top 5 Finalist standing nationwide, developing and pitching innovative e-governance digital solutions on the national stage.",
    images: egovPhotos,
    cover: coverFor("egov-team"),
    pdf: alicmanEgovPdf,
  },
  {
    title: "Gold Medalist Recognition\u00a0- eGov Hackathon",
    badge: "Gold Medal · University Recognition",
    source: "CvSU Trece Martires City Campus",
    description:
      "Awarded a gold medal and certificate by the university for the Top 5 finish in the eGov PH Hackathon, in recognition of innovation, technical aptitude, and teamwork. Given on December 14, 2026, during the campus's 21st Foundation Days.",
    image: image("cvsu_egov_award"),
    cover: coverFor("cvsu-medal"),
  },
];

const PREVIEW_COUNT = 6;

function Job({ job, onOpen }) {
  const total = job.images.length;
  // Spread the previews over the whole set: neighbouring photos are often near-identical
  const previews = Array.from({ length: Math.min(PREVIEW_COUNT, total) }, (_, i) => Math.floor((i * total) / Math.min(PREVIEW_COUNT, total)));
  const openAt = (index) =>
    onOpen({
      title: job.modalTitle,
      tag: "Field Documentation",
      description: "Photo Documentation & System Snapshots",
      images: job.images,
      index,
    });

  return (
    <div className="job tab-in">
      <header className="job-intro">
        <h3>{job.title}</h3>
        <p className="job-subtitle">{job.subtitle}</p>
        <p>{job.description}</p>
        <p className="job-role"><strong>{job.role}</strong>{job.period}</p>
      </header>

      {job.lists.map((list) => (
        <div key={list.title} className="job-list">
          <h4>{list.title}</h4>
          <ul>
            {list.items.map(([name, text]) => (
              <li key={text}>{name && <strong>{name} </strong>}{text}</li>
            ))}
          </ul>
        </div>
      ))}

      <div className="job-photos">
        <div className="job-photos-head">
          <h4>{job.galleryTitle}</h4>
          <Button small lead="images" onClick={() => openAt(0)}>View All {total} Photos</Button>
        </div>
        <div className="job-strip">
          {previews.map((index) => (
            <button
              key={job.images[index].thumb}
              type="button"
              className="photo"
              aria-label={`Enlarge photo ${index + 1} of ${total}`}
              onClick={() => openAt(index)}
            >
              <img src={job.images[index].thumb} alt={`${job.alt} ${index + 1}`} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Journey({ onOpen }) {
  return (
    <div className="card-row journey tab-in">
      {journey.map(({ date, title, description, images }) => (
        <article key={title} className="card">
          <button type="button" className="photo" aria-label={`Watch: ${title}`} onClick={() => onOpen({ title, tag: date, description, images })}>
            <img src={images[0].thumb} alt="" loading="lazy" />
            <span className="badge"><Icon name="play" size={14} /> {images.length > 1 ? images.length : "Video"}</span>
          </button>
          <div>
            <p className="card-meta">{date}</p>
            <h3>{title}</h3>
            <p className="note">{description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Experience({ onOpen }) {
  const [tab, setTab] = useState("ojt");

  return (
    <section id="experience" className="layer theme-dark">
      <div className="container">
        <SectionHead title="Experience & Milestones">
          <FilterBar label="Choose experience" tabs={TABS} value={tab} onChange={setTab} />
        </SectionHead>

        {tab === "journey" && <Journey onOpen={onOpen} />}
        {tab === "achievements" && (
          <div className="card-row awards tab-in">
            {AWARDS.map((award) => (
              <article key={award.title} className="card">
                <button
                  type="button"
                  className={award.cover ? "photo" : "photo whole"}
                  aria-label={`Enlarge: ${award.title}`}
                  onClick={() => onOpen({ title: award.title, tag: award.badge, description: award.description, images: award.images ?? [award.image] })}
                >
                  <img src={award.cover ?? award.image.thumb} alt={award.title} loading="lazy" />
                  {award.images && <span className="badge"><Icon name="images" size={14} /> {award.images.length}</span>}
                </button>
                <div>
                  <h3>{award.title}</h3>
                  <p className="card-meta">{award.badge}<br />{award.source}</p>
                  <p className="note">{award.description}</p>
                </div>
                {award.pdf && <Button small href={award.pdf} lead="file">View Certificate (PDF)</Button>}
              </article>
            ))}
          </div>
        )}
        {JOBS[tab] && <Job key={tab} job={JOBS[tab]} onOpen={onOpen} />}
      </div>
    </section>
  );
}
