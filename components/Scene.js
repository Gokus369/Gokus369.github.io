// The "in" class is added by ScrollTrigger in useCinema.js, so className here must stay static.
export default function Scene({ label, hue, className = "", children }) {
  return (
    <section className={`scene ${className}`} data-label={label} style={{ "--h": hue }}>
      {children}
    </section>
  );
}

export function Slate({ children }) {
  return <p className="slate reveal">{children}</p>;
}
