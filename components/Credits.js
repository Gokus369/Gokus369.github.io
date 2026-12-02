import { DATA } from "../data/portfolio";
import Reel from "./Reel";
import Scene, { Slate } from "./Scene";

export default function Credits({ onReplay }) {
  const contacts = [
    DATA.email && ["Email", `mailto:${DATA.email}`],
    DATA.phone && ["WhatsApp", `https://wa.me/${DATA.phone}`],
    ...Object.entries(DATA.socials).filter(([, url]) => url),
  ].filter(Boolean);

  return (
    <Scene label="End credits" hue={32} className="credits has-reel">
      <Reel name="contact" position="60% 30%" tint="left" />
      <Slate>End credits</Slate>
      <h2 className="reveal">Your story next?</h2>
      <dl className="reveal">
        <dt>Built, designed, shot, cut and marketed by</dt>
        <dd>{DATA.name}</dd>
      </dl>
      <p className="roles reveal">{DATA.scenes.map((s) => s.role.replaceAll(" ", " ")).join(" · ")}</p>
      <div className="reveal">
        {contacts.length ? (
          contacts.map(([label, href]) => (
            <a key={label} className="cta" href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
              {label}
            </a>
          ))
        ) : (
          <p className="lead">Contact details coming soon.</p>
        )}
        <button className="cta" onClick={onReplay}>Replay</button>
      </div>
    </Scene>
  );
}
