import { talks, awards } from '../data/profile.js';
import { PageTitle, useTitle } from '../components/Bits.jsx';

export default function Talks() {
  useTitle('Talks');
  return (
    <section className="container my-5">
      <PageTitle>Talks</PageTitle>
      {talks.map((t) => (
        <div className="entry" key={t.title}>
          <h5 className="fw-bold mb-1">{t.title}</h5>
          <p className="mb-1">{t.detail}</p>
          {t.link && (
            <a className="link-primary text-decoration-none" href={t.link} target="_blank" rel="noopener noreferrer">
              <span className="bi-play-circle me-1" />{t.linkLabel}
            </a>
          )}
        </div>
      ))}

      <h2 className="text-muted fw-bold mt-5 mb-4">Awards</h2>
      {awards.map((a) => (
        <div className="entry" key={a.title}>
          <h5 className="fw-bold mb-1">{a.title} <span className="text-muted fw-normal">({a.year})</span></h5>
          <p className="mb-0">{a.detail}</p>
        </div>
      ))}
    </section>
  );
}
