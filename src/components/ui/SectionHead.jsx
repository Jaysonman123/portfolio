/** Same heading block for every section: title, optional subtitle, and room for tabs or a button on the right. */
export default function SectionHead({ id, title, sub, children }) {
  return (
    <header className="section-head">
      <div data-reveal>
        <h2 id={id}>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {children}
    </header>
  );
}
