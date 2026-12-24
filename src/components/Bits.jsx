import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ME } from '../data/publications.js';
import { profile } from '../data/profile.js';

/* Browser tab title for each page. */
export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${profile.name}` : profile.name;
  }, [title]);
}

/* Internal links use the router; everything else opens in a new tab. Gold, no underline, like the reference. */
export function SmartLink({ to, children, className = 'link-primary text-decoration-none' }) {
  if (to.startsWith('/') && !to.endsWith('.pdf')) return <Link to={to} className={className}>{children}</Link>;
  return <a href={to} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}

/* Text with [label](url) links. */
export function Rich({ text }) {
  const out = [];
  const re = /\[(\[?[^\]]+\]?)\]\(([^)]+)\)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<SmartLink key={m.index} to={m[2]}>{m[1]}</SmartLink>);
    last = re.lastIndex;
  }
  out.push(text.slice(last));
  return out;
}

/* Image, or a light frame that keeps its place until one is added. */
export function Img({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(!src);
  if (failed) return <div className={'img-empty ' + className} role="img" aria-label={alt} />;
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

export function Authors({ list }) {
  return list.map((a, i) => (
    <span key={a}>{a === ME ? <strong>{a}</strong> : a}{i < list.length - 1 ? ', ' : ''}</span>
  ));
}

/* Gold text links like "Paper · Code" under an entry. */
export function TextLinks({ items }) {
  const shown = items.filter((i) => i.href);
  return (
    <p className="mb-0">
      {shown.map((i, n) => (
        <span key={i.label}>
          {n > 0 && <span className="text-muted mx-2">·</span>}
          <SmartLink to={i.href}>{i.label}</SmartLink>
        </span>
      ))}
    </p>
  );
}

/* Page heading in the reference's "About me" style. */
export function PageTitle({ children }) {
  return <h2 className="text-muted fw-bold mb-4">{children}</h2>;
}

/* Two buttons under every project/publication figure. Missing link → disabled. */
export function Btn({ href, children, primary }) {
  const cls = 'btn ' + (primary ? 'btn-primary' : 'btn-outline-primary');
  if (!href) return <button type="button" className={cls} disabled>{children}</button>;
  return <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
