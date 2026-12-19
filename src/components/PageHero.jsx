import FloatingBubbles from "./FloatingBubbles";

export default function PageHero({ title, lead }) {
  return (
    <div className="page-hero">
      <FloatingBubbles seed={4.1} scale={0.5} />
      <div className="wrap page-hero-inner">
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    </div>
  );
}
