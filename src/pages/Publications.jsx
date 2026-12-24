import { Link } from 'react-router-dom';
import { publications } from '../data/publications.js';
import { profile } from '../data/profile.js';
import { Authors, Img, PageTitle, TextLinks, useTitle } from '../components/Bits.jsx';

export default function Publications() {
  useTitle('Publications');
  return (
    <section className="container my-5">
      <PageTitle>Publications</PageTitle>
      <p className="text-muted">
        Also on{' '}
        <a className="link-primary text-decoration-none" href={profile.links.scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a>.
      </p>
      {publications.map((p) => (
        <div className="row entry" key={p.slug}>
          <div className="col-md-4 mb-3 mb-md-0">
            <Link to={`/publications/${p.slug}`} tabIndex={-1} aria-hidden="true">
              <Img src={p.image} alt="" className="thumb" />
            </Link>
          </div>
          <div className="col-md-8">
            <h5 className="fw-bold mb-1">
              <Link to={`/publications/${p.slug}`} className="link-dark text-decoration-none">{p.title}</Link>
            </h5>
            <p className="mb-1"><Authors list={p.authors} /></p>
            <p className="text-muted fst-italic mb-2">{p.venue}, {p.year}</p>
            <TextLinks items={[
              { label: 'Abstract', href: `/publications/${p.slug}` },
              { label: 'arXiv', href: p.links.paper },
              { label: 'PDF', href: p.links.pdf },
              { label: 'Code', href: p.links.code },
              { label: 'Talk', href: p.links.video },
            ]} />
          </div>
        </div>
      ))}
    </section>
  );
}
