import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';
import { Img, PageTitle, TextLinks, useTitle } from '../components/Bits.jsx';

function Entry({ p }) {
  return (
    <div className="row entry">
      <div className="col-md-4 mb-3 mb-md-0">
        <Link to={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true">
          <Img src={p.image} alt="" className="thumb" />
        </Link>
      </div>
      <div className="col-md-8">
        <h5 className="fw-bold mb-1">
          <Link to={`/projects/${p.slug}`} className="link-dark text-decoration-none">{p.title}</Link>
        </h5>
        <p className="text-muted mb-2">
          {p.period}{p.collaborators ? ` · ${p.collaborators}` : ''}
        </p>
        <p className="mb-2">{p.short}</p>
        <TextLinks items={[
          { label: 'Details', href: `/projects/${p.slug}` },
          { label: 'Paper', href: p.links.paper },
          { label: 'Code', href: p.links.code },
        ]} />
      </div>
    </div>
  );
}

export default function ProjectList() {
  useTitle('Projects');
  const ongoing = projects.filter((p) => p.status === 'ongoing');
  const done = projects.filter((p) => p.status !== 'ongoing');
  return (
    <section className="container my-5">
      <PageTitle>Projects</PageTitle>
      <h4 className="text-primary fw-semibold mb-1">Ongoing</h4>
      {ongoing.map((p) => <Entry key={p.slug} p={p} />)}
      <h4 className="text-primary fw-semibold mt-5 mb-1">Completed</h4>
      {done.map((p) => <Entry key={p.slug} p={p} />)}
    </section>
  );
}
