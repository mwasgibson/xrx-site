export default function PageHero({ title, lead }) {
  return (
    <div className="page-hero">
      <div className="wrap page-hero-inner">
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    </div>
  );
}
