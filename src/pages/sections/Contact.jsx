import { SleepingCat } from "../../components/Cat/Cat.jsx";
import { ButtonIcon } from "../../components/ui/Button.jsx";
import Icon from "../../components/ui/Icon.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";

const CHANNELS = [
  { icon: "email", label: "Email", value: "jaysonman790@gmail.com", action: "Send Email", href: "mailto:jaysonman790@gmail.com" },
  { icon: "phone", label: "Phone & SMS", value: "+63 981 195 4487", action: "Call / Text", href: "tel:+639811954487" },
  { icon: "telegram", label: "Telegram", value: "@markjaysonalicman", action: "Message on Telegram", href: "https://t.me/markjaysonalicman" },
  { icon: "facebook", label: "Facebook", value: "Mark Jayson Alicman", action: "View Profile", href: "https://www.facebook.com/mark.jayson.alicman" },
  { icon: "instagram", label: "Instagram", value: "@mj.alicman", action: "Follow on Instagram", href: "https://www.instagram.com/mj.alicman" },
];

export default function Contact() {
  return (
    <section id="contact" className="layer theme-light">
      <div className="container split">
        <div>
          <SectionHead title="Get In Touch" />
          <div className="prose" data-reveal>
            <p>
              Have an upcoming software project, career opportunity, or want to collaborate on web and AI solutions?
              Feel free to reach out directly through any of the channels below.
            </p>
            <p className="contact-place"><Icon name="pin" size={20} /> Sabang, Naic, Cavite, Philippines</p>
          </div>
        </div>

        <div className="channels" data-reveal>
          <SleepingCat className="contact-cat" />
          <ul>
            {CHANNELS.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  className="channel"
                  {...(channel.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <Icon name={channel.icon} size={22} />
                  <span className="channel-text"><span className="note">{channel.label}</span><strong>{channel.value}</strong></span>
                  <span className="btn btn-secondary btn-small"><span className="btn-label">{channel.action}</span><ButtonIcon name="arrow" /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
