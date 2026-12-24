import { Link } from 'react-router-dom';
import { PageTitle, useTitle } from '../components/Bits.jsx';

export default function NotFound() {
  useTitle('Page not found');
  return (
    <section className="container my-5">
      <PageTitle>Page not found</PageTitle>
      <p>This page does not exist. <Link to="/" className="link-primary text-decoration-none">Go to the homepage</Link>.</p>
    </section>
  );
}
