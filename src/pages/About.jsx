import { profile } from '../data/profile.js';
import { Img, Rich, useTitle } from '../components/Bits.jsx';
import { socials } from '../components/Layout.jsx';

export default function About() {
  useTitle(null);
  const [user, domain] = profile.email.split('@');

  return (
    <section id="home-page">
      <div className="container">
        <div className="row my-5">
          <div className="col-md-5 text-center">
            <Img src={profile.photo} alt={profile.name} className="avatar my-3" />
            <h2 className="fw-bold">{profile.name}</h2>
            <h4 className="text-primary">{profile.affiliation}</h4>
            <h4 className="text-muted">{profile.title}</h4>
          </div>

          <div className="col-md-7">
            <h2 className="text-muted fw-bold">About me</h2>
            {profile.bio.map((p, i) => <p key={i}><Rich text={p} /></p>)}
            {profile.note && <p><strong>{profile.noteLabel}</strong> {profile.note}</p>}
            <p className="pt-2 text-end">{user} (at) {domain.replace(/\./g, ' (dot) ')}</p>
            <h1 className="pt-5 text-center">
              {socials.map((s) => (
                <a key={s.label} className="m-4" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <span className={s.cls} />
                </a>
              ))}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
