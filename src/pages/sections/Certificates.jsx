import Button from "../../components/ui/Button.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { certificatesData } from "../../data/portfolio.js";

export default function Certificates({ onOpen }) {
  return (
    <section id="certificates" className="layer theme-dark">
      <div className="container">
        <SectionHead title="Certifications & Accreditations" />
        <div className="card-row certificates">
          {certificatesData.map((cert) => (
            <article key={cert.title} className="card" data-reveal>
              <button
                type="button"
                className={cert.cover ? "photo" : "photo whole"}
                aria-label={`Enlarge: ${cert.title}`}
                onClick={() => onOpen({ title: cert.title, tag: "Verification Document", description: cert.desc, images: [cert.image] })}
              >
                <img src={cert.cover ?? cert.image.thumb} alt={cert.title} loading="lazy" />
              </button>
              <div>
                <h3>{cert.title}</h3>
                <p className="card-meta">{cert.issuer}<br />{cert.date}</p>
                <p className="note">{cert.desc}</p>
              </div>
              {cert.isPdf && <Button small href={cert.pdfLink} lead="file">View Certificate (PDF)</Button>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
