import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { profile } from '../data/profile.js';
import logo from '../logo.svg';

const nav = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/publications', label: 'Publications' },
  { to: '/experience', label: 'Experience' },
  { to: '/talks', label: 'Talks' },
];

// Icon classes come from Bootstrap Icons (bi-*) and Academicons (ai-*), as on the reference site.
export const socials = [
  { cls: 'ai ai-google-scholar', href: profile.links.scholar, label: 'Google Scholar' },
  { cls: 'bi-github', href: profile.links.github, label: 'GitHub' },
  { cls: 'bi-linkedin', href: profile.links.linkedin, label: 'LinkedIn' },
];

export default function Layout() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [pathname]);

  // A project page keeps "Projects" highlighted.
  const owner = pathname.startsWith('/projects/') ? '/projects' : null;

  return (
    <div className="d-flex flex-column min-vh-100">
      <header className="sticky-top">
        <nav className="navbar px-4 navbar-expand-md navbar-light bg-light">
          <div className="container-xl text-dark fs-5">
            <div className="me-auto">
              <Link to="/" className="brand d-flex align-items-center text-decoration-none text-dark">
                <img src={logo} alt="" width="34" height="34" className="me-2" />
                <span className="fw-semibold">{profile.name}</span>
              </Link>
            </div>
            <button className="navbar-toggler" type="button" aria-controls="mainNav"
              aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
              <span className="navbar-toggler-icon" />
            </button>
            <div className={'collapse navbar-collapse flex-grow-0' + (open ? ' show' : '')} id="mainNav">
              <ul className="navbar-nav">
                {nav.map((n) => (
                  <li className="nav-item" key={n.to}>
                    <NavLink to={n.to} end={n.to === '/'}
                      className={({ isActive }) => 'nav-link' + ((owner ? owner === n.to : isActive) ? ' active' : '')}>
                      {n.label}
                    </NavLink>
                  </li>
                ))}
                <li className="nav-item">
                  <a className="nav-link" href={profile.links.cv} target="_blank" rel="noopener noreferrer">CV</a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <Outlet />

      <footer id="sticky-footer" className="mt-auto py-2 bg-dark text-white-50">
        <div className="container-xl d-md-none">
          <div className="justify-content-start d-flex">
            <small>© {profile.name} {new Date().getFullYear()}</small>
          </div>
        </div>
        <div className="container-xl d-none d-md-block">
          <div className="row">
            <div className="col-4 justify-content-start d-flex">
              <small>© {profile.name} {new Date().getFullYear()}</small>
            </div>
            <div className="col-4 justify-content-center d-flex">
              <ul className="nav list-unstyled">
                {[...socials, { cls: 'bi-envelope', href: `mailto:${profile.email}`, label: 'Email' }].map((s) => (
                  <li className="ms-3" key={s.label}>
                    <a className="text-white-50" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                      <span className={s.cls} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-4 justify-content-end d-flex">
              <small>Last updated {__UPDATED__}</small>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
