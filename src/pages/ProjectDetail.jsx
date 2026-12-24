import { Link, useParams } from 'react-router-dom';
import { getProject } from '../data/projects.js';
import { Btn, Img, useTitle } from '../components/Bits.jsx';
import NotFound from './NotFound.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = getProject(slug);
  useTitle(p ? p.title.split(':')[0] : 'Not found');
  if (!p) return <NotFound />;

  const ongoing = p.status === 'ongoing';
  const [backTo, backLabel] = ['/projects', 'Projects'];

  return (
    <section className="container my-5 detail">
      <Link to={backTo} className="link-secondary text-decoration-none">
        <span className="bi-arrow-left me-1" />{backLabel}
      </Link>
      <h2 className="fw-bold mt-3">{p.title}</h2>
      <p className="text-muted mb-1">
        {p.period}
        {ongoing && <span className="badge text-bg-light border ms-2 fw-normal">In progress</span>}
      </p>
      {p.collaborators && <p className="text-muted">{p.collaborators}</p>}

      <figure className="mt-4 mb-0">
        <Img src={p.image} alt={`${p.title}: overview`} className="figure-img img-fluid rounded w-100" />
        {p.imageCaption && <figcaption className="figure-caption text-center">{p.imageCaption}</figcaption>}
      </figure>

      <div className="d-flex gap-2 mt-3">
        <Btn href={p.links.paper} primary><span className="bi-file-earmark-pdf me-2" />Paper PDF</Btn>
        <Btn href={p.links.code}><span className="bi-github me-2" />Code</Btn>
      </div>

      <h4 className="text-muted fw-bold mt-5">Overview</h4>
      <p>{p.overview}</p>

      <h4 className="text-muted fw-bold mt-4">{ongoing ? 'Progress' : 'Contributions'}</h4>
      <ul>{p.contributions.map((c) => <li key={c} className="mb-2">{c}</li>)}</ul>

      {p.next?.length > 0 && (
        <>
          <h4 className="text-muted fw-bold mt-4">Next steps</h4>
          <ul>{p.next.map((c) => <li key={c} className="mb-2">{c}</li>)}</ul>
        </>
      )}
    </section>
  );
}
