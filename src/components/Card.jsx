import { Link } from 'react-router-dom';

export default function Card({ title, text, to, link, headingLevel = 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="card">
      <Heading className="card-title">{title}</Heading>
      <p>{text}</p>
      <Link className="go" to={to}>{link}</Link>
    </article>
  );
}
