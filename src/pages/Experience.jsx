import { experience, education } from '../data/profile.js';
import { PageTitle, useTitle } from '../components/Bits.jsx';

/* One organization; its roles are stacked on a small gold timeline. */
function Org({ org, period, location, roles }) {
  return (
    <div className="row entry">
      <div className="col-md-3 text-muted mb-2 mb-md-0">
        <div>{period}</div>
        {location && <small>{location}</small>}
      </div>
      <div className="col-md-9">
        <h5 className="fw-bold text-primary mb-3">{org}</h5>
        <div className={roles.length > 1 ? 'roles roles-multi' : 'roles'}>
          {roles.map((r) => (
            <div className="role" key={r.role + r.period}>
              <div className="d-flex flex-wrap align-items-baseline gap-2 mb-1">
                <h6 className="fw-bold mb-0">{r.role}</h6>
                {r.type && <span className="badge rounded-pill text-bg-light border fw-normal">{r.type}</span>}
                <span className="text-muted small ms-md-auto">{r.period}</span>
              </div>
              <ul className="mb-0">
                {r.points.map((pt) => <li key={pt} className="mb-1">{pt}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  useTitle('Experience');
  return (
    <section className="container my-5">
      <PageTitle>Experience</PageTitle>
      {experience.map((e) => <Org key={e.org} {...e} />)}

      <h2 className="text-muted fw-bold mt-5 mb-4">Education</h2>
      {education.map((e) => (
        <div className="row entry" key={e.degree}>
          <div className="col-md-3 text-muted mb-2 mb-md-0">
            <div>{e.period}</div>
            <small>{e.location}</small>
          </div>
          <div className="col-md-9">
            <h5 className="fw-bold mb-1">{e.degree}</h5>
            <p className="text-primary mb-0">{e.place}</p>
          </div>
        </div>
      ))}
    </section>
  );
}