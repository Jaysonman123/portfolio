import { useEffect, useRef, useState } from "react";
import Button from "./Button.jsx";
import Icon from "./Icon.jsx";
import "./ui.css";

/** Native <dialog>: the browser handles focus trapping and Escape. */
export default function Lightbox({ item, onClose }) {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(item.index ?? 0);
  const { images, title, tag, description, liveUrl } = item;
  const many = images.length > 1;
  const current = images[index];
  const label = current.caption ?? `${title}, image ${index + 1} of ${images.length}`;
  const step = (by) => setIndex((i) => (i + by + images.length) % images.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("no-scroll");
    return () => {
      document.documentElement.classList.remove("no-scroll");
      dialog.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    dialogRef.current
      .querySelector(".lightbox-thumbs [aria-current]")
      ?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [index]);

  const onKeyDown = (e) => {
    if (!many) return;
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox theme-dark"
      aria-label={title}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={onKeyDown}
    >
      <div className="lightbox-inner">
        <header>
          <div>
            <h2>{title}</h2>
            <p>{tag}</p>
          </div>
          {liveUrl && <Button variant="primary" small href={liveUrl} icon="arrow">Live Website</Button>}
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close gallery"><Icon name="close" /></button>
        </header>

        <div className="lightbox-stage">
          {many && <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous image"><Icon name="prev" /></button>}
          {current.video
            ? <video key={index} src={current.video} poster={current.full} aria-label={label} controls autoPlay muted loop playsInline />
            : <img key={index} src={current.full} alt={label} />}
          {many && <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next image"><Icon name="next" /></button>}
        </div>

        <footer>
          {description && <p>{description}</p>}
          {(many || current.caption) && (
            <p className="lightbox-count" aria-live="polite">
              {[current.caption, many && `${current.video ? "Video" : "Image"} ${index + 1} of ${images.length}`].filter(Boolean).join(" · ")}
            </p>
          )}
          {many && (
            <div className="lightbox-thumbs">
              {images.map((img, i) => (
                  <button key={img.thumb} type="button" aria-label={`Show image ${i + 1}`} aria-current={i === index || undefined} onClick={() => setIndex(i)}>
                    <img src={img.thumb} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
          )}
        </footer>
      </div>
    </dialog>
  );
}
