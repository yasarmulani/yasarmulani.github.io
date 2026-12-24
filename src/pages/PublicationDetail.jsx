import { Link, useParams } from 'react-router-dom';
import { getPublication } from '../data/publications.js';
import { Authors, Btn, Img, useTitle } from '../components/Bits.jsx';
import NotFound from './NotFound.jsx';

export default function PublicationDetail() {
  const { slug } = useParams();
  const p = getPublication(slug);
  useTitle(p ? p.short || p.title : 'Not found');
  if (!p) return <NotFound />;

  return (
    <section className="container my-5 detail">
      <Link to="/publications" className="link-secondary text-decoration-none">
        <span className="bi-arrow-left me-1" />Publications
      </Link>
      <h2 className="fw-bold mt-3">{p.title}</h2>
      <p className="mb-1"><Authors list={p.authors} /></p>
      <p className="text-muted fst-italic">{p.venue} · {p.date}</p>

      <figure className="mt-4 mb-0">
        <Img src={p.image} alt={`${p.title}: main figure`} className="figure-img img-fluid rounded w-100" />
      </figure>

      <div className="d-flex gap-2 mt-3 flex-wrap">
        <Btn href={p.links.paper} primary><span className="ai ai-arxiv me-2" />Paper</Btn>
        <Btn href={p.links.pdf}><span className="bi-file-earmark-pdf me-2" />PDF</Btn>
        {p.links.video && <Btn href={p.links.video}><span className="bi-play-circle me-2" />Talk</Btn>}
      </div>

      <h4 className="text-muted fw-bold mt-5">Abstract</h4>
      {p.abstract.map((para, i) => <p key={i}>{para}</p>)}

      <h4 className="text-muted fw-bold mt-4">Citation</h4>
      <pre className="bg-light border rounded p-3 small">{p.bibtex}</pre>
    </section>
  );
}
