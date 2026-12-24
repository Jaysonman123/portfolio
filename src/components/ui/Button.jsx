import Icon from "./Icon.jsx";
import "./ui.css";

/** On hover the icon slides out and a copy of it slides in behind. */
export function ButtonIcon({ name }) {
  return (
    <span className={`btn-icon btn-icon-${name}`} aria-hidden="true">
      <Icon name={name} />
      <Icon name={name} />
    </span>
  );
}

/**
 * Every button on the site.
 * variant: "primary" (filled) or "secondary" (outlined).
 * icon: moves on hover, after the label. lead: stays still, before the label.
 * With href it is a link, and links to other sites or files open in a new tab.
 */
export default function Button({ variant = "secondary", small = false, href, icon, lead, className = "", children, ...props }) {
  const Tag = href ? "a" : "button";
  const newTab = /^https?:|\.pdf$/.test(href ?? "");
  return (
    <Tag
      className={`btn btn-${variant} ${small ? "btn-small" : ""} ${className}`}
      {...(href ? { href } : { type: "button" })}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    >
      {lead && <Icon name={lead} />}
      {children}
      {icon && <ButtonIcon name={icon} />}
    </Tag>
  );
}
